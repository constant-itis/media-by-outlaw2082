const path = require("node:path");
const { app, BrowserWindow } = require("electron");

const ROOT = path.join(__dirname, "..");
const VIEWPORTS = [
  { width: 920, height: 680 },
  { width: 1366, height: 720 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 }
];

async function waitForReady(window) {
  await window.webContents.executeJavaScript("document.fonts ? document.fonts.ready : Promise.resolve()");
  await new Promise((resolve) => setTimeout(resolve, 80));
}

async function readLayoutState(window, label) {
  return window.webContents.executeJavaScript(`
    (() => {
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      const doc = document.documentElement;
      const body = document.body;
      const tolerance = 1;
      const pageScrolls =
        doc.scrollHeight > doc.clientHeight + tolerance ||
        doc.scrollWidth > doc.clientWidth + tolerance ||
        body.scrollHeight > window.innerHeight + tolerance ||
        body.scrollWidth > window.innerWidth + tolerance;
      const runBlock = document.querySelector(".workspace-block--grow");
      const runRect = runBlock ? runBlock.getBoundingClientRect() : null;
      const workspaceRect = document.querySelector(".workspace-card")?.getBoundingClientRect();
      const statusSlotRect = document.querySelector(".status-slot")?.getBoundingClientRect();

      return {
        label: ${JSON.stringify(label)},
        viewport,
        pageScrolls,
        doc: {
          clientWidth: doc.clientWidth,
          clientHeight: doc.clientHeight,
          scrollWidth: doc.scrollWidth,
          scrollHeight: doc.scrollHeight
        },
        body: {
          scrollWidth: body.scrollWidth,
          scrollHeight: body.scrollHeight
        },
        runRect: runRect && {
          top: runRect.top,
          right: runRect.right,
          bottom: runRect.bottom,
          left: runRect.left
        },
        workspaceRect: workspaceRect && {
          top: workspaceRect.top,
          right: workspaceRect.right,
          bottom: workspaceRect.bottom,
          left: workspaceRect.left
        },
        statusSlotRect: statusSlotRect && {
          top: statusSlotRect.top,
          right: statusSlotRect.right,
          bottom: statusSlotRect.bottom,
          left: statusSlotRect.left
        }
      };
    })()
  `);
}

async function assertNoPageScroll(window, label) {
  const state = await readLayoutState(window, label);
  if (state.pageScrolls) {
    throw new Error(`${label}: page scroll detected ${JSON.stringify(state)}`);
  }
}

async function testOpenSelects(window, label) {
  const failures = await window.webContents.executeJavaScript(`
    (async () => {
      const failures = [];
      const delay = () => new Promise((resolve) => setTimeout(resolve, 20));
      const triggers = Array.from(document.querySelectorAll("[data-select-trigger]"));

      for (const trigger of triggers) {
        trigger.click();
        await delay();
        const select = trigger.closest(".custom-select");
        const menu = select?.querySelector(".custom-select__menu");
        const menuRect = menu?.getBoundingClientRect();
        const runRect = document.querySelector(".workspace-block--grow")?.getBoundingClientRect();
        const insideViewport = menuRect &&
          menuRect.left >= -1 &&
          menuRect.right <= window.innerWidth + 1 &&
          menuRect.top >= -1 &&
          menuRect.bottom <= window.innerHeight + 1;
        const triggerInRunBlock = document.querySelector(".workspace-block--grow")?.contains(trigger);
        const avoidsRunBlock = triggerInRunBlock || !runRect || !menuRect || menuRect.bottom <= runRect.top + 1 || menuRect.top >= runRect.bottom - 1;

        if (!insideViewport || !avoidsRunBlock) {
          failures.push({
            field: trigger.dataset.selectTrigger,
            insideViewport,
            avoidsRunBlock,
            menuRect: menuRect && {
              top: menuRect.top,
              right: menuRect.right,
              bottom: menuRect.bottom,
              left: menuRect.left
            },
            runRect: runRect && {
              top: runRect.top,
              right: runRect.right,
              bottom: runRect.bottom,
              left: runRect.left
            }
          });
        }

        document.body.click();
        await delay();
      }

      return failures;
    })()
  `);

  if (failures.length > 0) {
    throw new Error(`${label}: select menu layout failures ${JSON.stringify(failures)}`);
  }
}

async function showConflictNotice(window) {
  await window.webContents.executeJavaScript(`
    (() => {
      const notice = document.getElementById("status-notice");
      const text = document.getElementById("status-notice-text");
      const editor = document.getElementById("status-notice-editor");
      const actions = document.getElementById("status-notice-actions");
      const success = document.getElementById("status-success");

      success.classList.add("is-hidden");
      text.textContent = "Taka nazwa pliku jest juz zajeta. Podaj inna nazwe albo wybierz automatyczne numerowanie.";
      editor.classList.remove("is-hidden");
      actions.classList.remove("is-hidden");
      notice.classList.remove("is-hidden");
    })()
  `);
}

async function clickElement(window, selector) {
  const errorMessage = `Missing element: ${selector}`;
  await window.webContents.executeJavaScript(`
    (() => {
      const element = document.querySelector(${JSON.stringify(selector)});
      if (!element) {
        throw new Error(${JSON.stringify(errorMessage)});
      }
      element.click();
    })()
  `);
  await waitForReady(window);
}

async function openCategory(window, type) {
  await window.webContents.executeJavaScript(`
    (() => {
      const button = document.querySelector('.category-btn[data-type="${type}"]');
      if (!button) {
        throw new Error("Missing category: ${type}");
      }
      if (!button.closest(".category-group")?.classList.contains("is-open")) {
        button.click();
      }
    })()
  `);
  await waitForReady(window);
}

async function runForViewport(size) {
  console.log(`layout smoke viewport ${size.width}x${size.height}`);
  const window = new BrowserWindow({
    width: size.width,
    height: size.height,
    useContentSize: true,
    show: false,
    webPreferences: {
      preload: path.join(ROOT, "electron", "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  try {
    await window.loadFile(path.join(ROOT, "index.html"));
    await waitForReady(window);
    await assertNoPageScroll(window, `${size.width}x${size.height}: initial`);

    const operationSelectors = await window.webContents.executeJavaScript(`
      Array.from(document.querySelectorAll(".operation-button")).map((button, index) => ({
        selector: '.operation-button:nth-of-type(' + (index + 1) + ')',
        type: button.dataset.type,
        id: button.dataset.operationId
      }))
    `);

    const categories = await window.webContents.executeJavaScript(`
      Array.from(document.querySelectorAll(".category-btn")).map((button) => button.dataset.type)
    `);

    for (const type of categories) {
      await openCategory(window, type);
      await assertNoPageScroll(window, `${size.width}x${size.height}: category ${type}`);
    }

    for (const operation of operationSelectors) {
      await openCategory(window, operation.type);
      await clickElement(window, `.operation-button[data-operation-id="${operation.id}"]`);
      await assertNoPageScroll(window, `${size.width}x${size.height}: operation ${operation.id}`);
      await testOpenSelects(window, `${size.width}x${size.height}: operation ${operation.id}`);
      await showConflictNotice(window);
      await assertNoPageScroll(window, `${size.width}x${size.height}: notice ${operation.id}`);
    }
  } finally {
    window.destroy();
  }
}

async function runLayoutSmoke() {
  for (const size of VIEWPORTS) {
    await runForViewport(size);
  }
  console.log("layout smoke ok");
}

module.exports = { runLayoutSmoke };

if (require.main === module) {
  app.whenReady()
    .then(async () => {
      await runLayoutSmoke();
      app.quit();
    })
    .catch((error) => {
      console.error(error);
      app.exit(1);
    });
}
