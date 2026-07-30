const DEFAULT_LANGUAGE = "pl";
const SUPPORTED_LANGUAGES = new Set(["pl", "en"]);

const dictionaries = {
  pl: {
    dialogs: {
      filters: {
        images: "Obrazy",
        allowedFiles: "Dozwolone pliki"
      },
      outputDir: {
        title: "Wybierz folder wyjściowy",
        button: "Wybierz folder"
      },
      supportFile: {
        title: "Wybierz plik",
        titleForField: "Wybierz plik: {fieldLabel}",
        button: "Wybierz plik"
      }
    },
    main: {
      errors: {
        invalidJobPayload: "Nieprawidłowe dane zadania.",
        invalidMediaType: "Nieprawidłowy typ mediów.",
        invalidOperation: "Nieprawidłowa operacja.",
        noOperationSelected: "Nie wybrano operacji.",
        emptyInputList: "Lista plików wejściowych jest pusta.",
        invalidInputPaths: "Lista plików wejściowych zawiera nieprawidłowe ścieżki.",
        missingOutputDir: "Nie wybrano folderu wyjściowego.",
        invalidExtraInputs: "Nieprawidłowe dodatkowe pliki wejściowe.",
        invalidOutputNameOverrides: "Nieprawidłowe nadpisania nazw plików wyjściowych.",
        invalidInputMediaInfo: "Nieprawidłowe informacje o plikach wejściowych.",
        invalidCpuLimit: "Nieprawidłowy limit CPU.",
        processingModuleMissing: "Nie odnaleziono wbudowanego modułu przetwarzania.",
        audioAnalysisModuleMissing: "Nie odnaleziono modułu analizy audio.",
        invalidProbeFileList: "Nieprawidłowa lista plików do analizy.",
        invalidAudioProbeFileList: "Nieprawidłowa lista plików do analizy audio.",
        unreadableInputFile: "Nie udało się odczytać pliku wejściowego: {fileName}",
        missingSupportFile: "Nie wybrano pliku pomocniczego: {fieldLabel}.",
        unreadableSupportFile: "Nie udało się odczytać pliku pomocniczego: {fieldLabel}.",
        missingCoverFile: "Nie wybrano pliku okładki dla jednego z plików.",
        unreadableCoverFile: "Nie udało się odczytać pliku okładki przypisanego do jednego z plików.",
        audioAnalyzeFailed: "Nie udało się przeanalizować dźwięku.",
        audioTracksAnalyzeFailed: "Nie udało się przeanalizować ścieżek audio.",
        audioAnalyzeDataReadFailed: "Nie udało się odczytać danych analizy audio.",
        audioBitrateAnalyzeFailed: "Nie udało się przeanalizować bitrate audio."
      },
      results: {
        listJoiner: " i ",
        extractAudio: {
          noAudioTrack: "Brak ścieżki audio",
          unsupportedOriginalCodec: "Nieobsługiwany kodek audio w trybie Oryginalne audio",
          failed: "Błąd wyodrębniania audio"
        },
        metadata: {
          noneAdded: "Nie dodano metadanych dla tego formatu pliku.",
          noneAddedWithItems: "Nie dodano metadanych ({items}) dla tego formatu pliku.",
          partiallyAdded: "Dodano tylko część metadanych. Pominięto: {items}.",
          textFields: "pola tekstowe",
          cover: "okładka",
          removeCover: "usunięcie okładki"
        },
        ffmpeg: {
          exitedWithCode: "Przetwarzanie zakończyło działanie kodem {code}.",
          outputMissing: "Przetwarzanie zakończyło się bez błędu, ale plik wyjściowy nie został utworzony."
        }
      }
    }
  },
  en: {
    dialogs: {
      filters: {
        images: "Images",
        allowedFiles: "Allowed files"
      },
      outputDir: {
        title: "Choose output folder",
        button: "Choose folder"
      },
      supportFile: {
        title: "Choose file",
        titleForField: "Choose file: {fieldLabel}",
        button: "Choose file"
      }
    },
    main: {
      errors: {
        invalidJobPayload: "Invalid job payload.",
        invalidMediaType: "Invalid media type.",
        invalidOperation: "Invalid operation.",
        noOperationSelected: "No operation selected.",
        emptyInputList: "The input file list is empty.",
        invalidInputPaths: "The input file list contains invalid paths.",
        missingOutputDir: "No output folder was selected.",
        invalidExtraInputs: "Invalid extra input files.",
        invalidOutputNameOverrides: "Invalid output file name overrides.",
        invalidInputMediaInfo: "Invalid input file information.",
        invalidCpuLimit: "Invalid CPU limit.",
        processingModuleMissing: "The bundled processing module was not found.",
        audioAnalysisModuleMissing: "The audio analysis module was not found.",
        invalidProbeFileList: "Invalid file list for analysis.",
        invalidAudioProbeFileList: "Invalid file list for audio analysis.",
        unreadableInputFile: "Could not read input file: {fileName}",
        missingSupportFile: "No support file selected: {fieldLabel}.",
        unreadableSupportFile: "Could not read support file: {fieldLabel}.",
        missingCoverFile: "No cover image file was selected for one of the files.",
        unreadableCoverFile: "Could not read the cover image file assigned to one of the files.",
        audioAnalyzeFailed: "Could not analyze audio.",
        audioTracksAnalyzeFailed: "Could not analyze audio tracks.",
        audioAnalyzeDataReadFailed: "Could not read audio analysis data.",
        audioBitrateAnalyzeFailed: "Could not analyze audio bitrate."
      },
      results: {
        listJoiner: " and ",
        extractAudio: {
          noAudioTrack: "No audio track found",
          unsupportedOriginalCodec: "Unsupported audio codec in Original audio mode",
          failed: "Audio extraction failed"
        },
        metadata: {
          noneAdded: "No metadata was added for this file format.",
          noneAddedWithItems: "No metadata was added ({items}) for this file format.",
          partiallyAdded: "Only some metadata was added. Skipped: {items}.",
          textFields: "text fields",
          cover: "cover image",
          removeCover: "cover removal"
        },
        ffmpeg: {
          exitedWithCode: "Processing exited with code {code}.",
          outputMissing: "Processing finished without an error, but the output file was not created."
        }
      }
    }
  }
};

function normalizeMainLanguage(language) {
  return SUPPORTED_LANGUAGES.has(language) ? language : DEFAULT_LANGUAGE;
}

function tMain(language, key, params = {}) {
  const normalizedLanguage = normalizeMainLanguage(language);
  const value = getDictionaryValue(dictionaries[normalizedLanguage], key)
    ?? getDictionaryValue(dictionaries[DEFAULT_LANGUAGE], key)
    ?? key;

  if (typeof value !== "string") {
    return key;
  }

  return value.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, paramName) => (
    Object.prototype.hasOwnProperty.call(params, paramName)
      ? String(params[paramName])
      : match
  ));
}

function getDictionaryValue(dictionary, key) {
  return String(key)
    .split(".")
    .reduce((value, segment) => value?.[segment], dictionary);
}

module.exports = {
  normalizeMainLanguage,
  tMain
};
