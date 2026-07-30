export const HELP_AUTHOR_SIGNATURE_EN = "App author: Outlaw2082";

export const GLOBAL_CPU_LIMIT_HELP_EN = {
  title: "CPU limit",
  text: "CPU limit lets you reduce processor usage during processing. The default is 100%, which means no limit. You can choose 90%, 80%, 70%, 60%, 50%, 40%, 30%, 20%, or 10%. Lower values reduce CPU usage and lower process priority, but they can make processing take longer. This is especially useful for batch processing when you still want to use your computer comfortably."
};

export const DEFAULT_HELP_ENTRY_EN = {
  title: "Instructions",
  category: "",
  summary: "Instructions for this tab are still being prepared.",
  whenToUse: [],
  intro: {
    input: "",
    output: ""
  },
  fields: [],
  batchProcessing: {
    supported: true,
    note: "This app supports processing many files. If you select several input files, the chosen settings will be applied to the whole queue unless a given tab requires separate settings for each file."
  },
  cpuLimit: {
    note: ""
  },
  warnings: [],
  tips: []
};

export const OPERATION_HELP_EN = {
  convert_video: {
    title: "Format and quality",
    category: "video",
    summary: "This tab changes the video format, codec, and bitrate. It is the main place to prepare a video for a player, phone, website, or archive.",
    whenToUse: [
      "When you want to convert a video to a different format.",
      "When the file is too large and you want to choose quality through bitrate deliberately.",
      "When you need a more universal format, most often MP4 with the H.264 codec."
    ],
    intro: {
      input: "Video files, for example MP4, MOV, MKV, WEBM, or AVI.",
      output: "A video file in the selected target format."
    },
    fields: [
      {
        key: "videoFormat",
        label: "Target format",
        type: "select",
        defaultValue: "MP4",
        options: ["MP4", "MKV", "WEBM", "MOV", "AVI"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the output file container, which is the file type visible in the extension.",
        practicalExample: "MP4 is usually the safest choice for phones, Windows, and web publishing.",
        warnings: []
      },
      {
        key: "videoCodec",
        label: "Video codec",
        type: "select",
        defaultValue: "H.264",
        options: ["H.264", "H.265", "VP9", "VP8", "MPEG-4"],
        range: null,
        unit: null,
        required: true,
        explanation: "The codec determines how the image is compressed. Available options depend on the selected file format.",
        practicalExample: "H.264 is often a good choice when compatibility with many devices matters.",
        warnings: ["Not every codec is available for every format."]
      },
      {
        key: "videoBitrate",
        label: "Video bitrate",
        type: "select",
        defaultValue: "8M",
        options: ["1M", "1.5M", "2M", "2.5M", "3M", "4M", "5M", "6M", "7.5M", "8M", "10M", "12M", "16M", "20M", "24M", "30M", "35M", "40M", "45M", "50M", "60M", "80M", "100M", "120M"],
        range: null,
        unit: "Mb/s",
        required: true,
        explanation: "Bitrate affects how much data is allocated to the image. Higher bitrate usually gives better quality and a larger file, while lower bitrate reduces file size but may lower image quality.",
        practicalExample: "For Full HD, 8M is a good starting point, and for 4K it is usually worth choosing a higher value.",
        warnings: ["Bitrate that is too low can cause blocking, smearing, and loss of detail."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many files, the selected format, codec, and quality settings will be applied to every video in the queue."
    },
    cpuLimit: {
      note: "Video conversion can put a heavy load on the computer, so CPU limit is very useful for longer videos or larger queues."
    },
    warnings: ["Changing the codec or bitrate usually means re-encoding, so the result may differ in quality from the original."],
    tips: ["If you are not sure where to start, choose MP4, H.264, and a bitrate matched to the video resolution."]
  },
  video_to_gif: {
    title: "Video to GIF",
    category: "video",
    summary: "This tab creates an animated GIF or WebP from a video file. The most important decisions are animation smoothness and size.",
    whenToUse: [
      "When you want to make a short animation to send or publish.",
      "When you do not need sound, only a looping image.",
      "When you want to prepare a lighter WebP instead of a classic GIF."
    ],
    intro: {
      input: "Video files, for example MP4, MOV, MKV, WEBM, or AVI.",
      output: "An animated GIF or animated WebP, depending on the switch."
    },
    fields: [
      {
        key: "gifFpsPreset",
        label: "Frames per second (FPS)",
        type: "select",
        defaultValue: "12 FPS",
        options: ["8", "10", "12", "15", "24", "25", "30", "50", "60"],
        range: null,
        unit: "FPS",
        required: true,
        explanation: "Defines how many animation frames should appear each second. More frames mean smoother motion.",
        practicalExample: "12 FPS is often enough for short animations and keeps file size reasonable.",
        warnings: ["High FPS can greatly increase file size as well as RAM and CPU usage."]
      },
      {
        key: "gifResolutionPreset",
        label: "GIF/WebP resolution",
        type: "select",
        defaultValue: "480p",
        options: ["240p", "360p", "480p", "720p", "1080p", "original"],
        range: null,
        unit: null,
        required: true,
        explanation: "Sets the resolution of the final animation. Lower resolution means a smaller file.",
        practicalExample: "480p is a good balance between readability and file size.",
        warnings: ["The original option can create very large animations."]
      },
      {
        key: "gifExportWebp",
        label: "WebP instead of GIF",
        type: "toggle",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Switches the result from GIF to animated WebP. WebP often gives a smaller file with a similar look.",
        practicalExample: "Enable WebP if the animation will be used on a website and you want a smaller file.",
        warnings: ["GIF is sometimes easier for simple sharing because it is more familiar and widely supported."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the app will prepare an animation for each file using the same FPS, resolution, and format settings."
    },
    cpuLimit: {
      note: "Creating animations with high FPS or high resolution can load the computer heavily, so a lower CPU limit can help with larger queues."
    },
    warnings: ["GIF does not carry audio and can become very large very quickly with longer clips."],
    tips: ["For the web, it is usually best to start with 480p and 12 or 15 FPS, then increase quality only if needed."]
  },
  resize_video: {
    title: "Change resolution",
    category: "video",
    summary: "This tab resizes a video to a chosen preset and saves it in the selected format. It is useful for preparing landscape, portrait, HD, Full HD, or 4K versions.",
    whenToUse: [
      "When the video needs to match a specific platform or screen.",
      "When you want to reduce resolution to make the file smaller.",
      "When you need a portrait or landscape version in a standard size."
    ],
    intro: {
      input: "Video files.",
      output: "A video file in the selected resolution and format."
    },
    fields: [
      {
        key: "resolutionPreset",
        label: "Resolution preset",
        type: "select",
        defaultValue: "Full HD landscape",
        options: ["4K landscape", "Full HD landscape", "HD landscape", "4K portrait", "Full HD portrait", "HD portrait"],
        range: null,
        unit: "px",
        required: true,
        explanation: "Chooses the target resolution and orientation. The app fits the image into the frame using the current logic, without simply stretching it.",
        practicalExample: "Full HD portrait works well for phone content, while Full HD landscape suits a standard video.",
        warnings: ["Changing orientation may require adding space in the frame or fitting the image to it."]
      },
      {
        key: "resizeVideoFormat",
        label: "Output format",
        type: "select",
        defaultValue: "MP4",
        options: ["MP4", "MOV", "MKV", "AVI", "WEBM"],
        range: null,
        unit: null,
        required: true,
        explanation: "Determines the output file format after resizing.",
        practicalExample: "MP4 is usually the most convenient format if the file should work on many devices.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same resolution preset and output format will be applied to the whole queue."
    },
    cpuLimit: {
      note: "Changing resolution requires recalculating the image, so with many videos a lower CPU limit can help keep the computer responsive."
    },
    warnings: ["Upscaling a small video to a large resolution does not add real detail, it only stretches the material to a bigger size."],
    tips: ["If you want a smaller file, it is usually better to reduce resolution than to lower quality too much."]
  },
  trim_video: {
    title: "Trim video",
    category: "video",
    summary: "This tab cuts a video segment from the chosen starting point for the given duration.",
    whenToUse: [
      "When you want to keep only a specific part of a video.",
      "When you need a short clip from a longer recording.",
      "When you want to remove the beginning or ending of the material."
    ],
    intro: {
      input: "Video files.",
      output: "An MP4 file containing the selected segment."
    },
    fields: [
      {
        key: "startTime",
        label: "Start time",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "Defines the moment where the trimmed segment starts.",
        practicalExample: "Enter 00:01:30 to start the clip at 1 minute and 30 seconds.",
        warnings: ["The format must be HH:MM:SS."]
      },
      {
        key: "duration",
        label: "Duration",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "Defines how long the trimmed segment should be. This is not the ending time, only the clip duration.",
        practicalExample: "If start is 00:01:30 and duration is 00:00:20, the result will be about 20 seconds long.",
        warnings: ["A value of 00:00:00 does not create a meaningful segment."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same start time and the same segment length will be used for every file."
    },
    cpuLimit: {
      note: "Trimming is usually lighter than full conversion, but with many long files CPU limit can still be useful."
    },
    warnings: ["Make sure the selected segment exists in every file, especially when processing many videos at once."],
    tips: ["Check the start time in a player first, then enter it in HH:MM:SS format."]
  },
  extract_audio: {
    title: "Extract audio",
    category: "video",
    summary: "This tab lets you pull sound from a video or remove audio from a video file.",
    whenToUse: [
      "When you want to save only the sound from a video.",
      "When you need a version of a video without sound.",
      "When you want to convert the audio track to a more convenient format."
    ],
    intro: {
      input: "Video files with audio or without audio.",
      output: "An audio file in the selected format or an MP4 file without sound, depending on the action."
    },
    fields: [
      {
        key: "extractAudioAction",
        label: "Action",
        type: "select",
        defaultValue: "Extract audio",
        options: ["Extract audio", "Remove audio"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses whether the app should save only the sound or prepare a video without an audio track.",
        practicalExample: "Choose Remove audio when you want to publish a video without sound.",
        warnings: []
      },
      {
        key: "extractAudioFormat",
        label: "Audio format",
        type: "select",
        defaultValue: "Original audio",
        options: ["original", "mp3", "aac", "opus", "ogg"],
        range: null,
        unit: null,
        required: true,
        explanation: "Defines the output audio format. Original tries to keep the original audio when possible.",
        practicalExample: "MP3 or AAC are usually the most universal choices for everyday use.",
        warnings: ["Opus and OGG can compress well, but they are not always as convenient on every device."]
      },
      {
        key: "extractAudioBitrate",
        label: "Bitrate",
        type: "select",
        defaultValue: "192k",
        options: ["Options depend on the format"],
        range: null,
        unit: "kb/s",
        required: true,
        explanation: "This appears only when you choose a specific audio format instead of original. Higher bitrate usually means better quality and a larger file.",
        practicalExample: "192k is a sensible choice for speech and many recordings, while 256k or 320k may be better for music.",
        warnings: ["This field is not needed when keeping the original audio."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same action and the same audio settings will be applied to every file in the queue."
    },
    cpuLimit: {
      note: "Extracting original audio can be light, but converting to another format can already put more load on the processor with larger batches."
    },
    warnings: ["If the video has no audio track, the extract operation will have nothing to save."],
    tips: ["Choose original when you want to pull the sound out quickly without deliberately changing the format."]
  },
  rotate_video: {
    title: "Rotate video",
    category: "video",
    summary: "This tab corrects video orientation or creates a mirrored image.",
    whenToUse: [
      "When a video was recorded on a phone in the wrong orientation.",
      "When you want to rotate the material by 90 or 180 degrees.",
      "When you need a mirrored version of the image."
    ],
    intro: {
      input: "Video files.",
      output: "An MP4 file with a rotated or mirrored image."
    },
    fields: [
      {
        key: "rotation",
        label: "Options",
        type: "select",
        defaultValue: "None",
        options: ["None", "90° right", "90° left", "180°", "Mirror"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses how the image orientation should be changed.",
        practicalExample: "If the video lies on its side, choose 90° right or 90° left depending on the correction you need.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same rotation option will be applied to all files."
    },
    cpuLimit: {
      note: "Rotating video requires saving the image again, so with many files CPU limit can help reduce computer load."
    },
    warnings: ["Before batch processing, make sure all videos need the same correction."],
    tips: ["The None option is useful as a safe starting point if you only want to inspect the parameter layout first."]
  },
  grayscale_video: {
    title: "Video color and style",
    category: "video",
    summary: "This tab lets you apply a color preset or make manual adjustments to brightness, contrast, and saturation.",
    whenToUse: [
      "When you want to give a video a specific mood quickly.",
      "When the material is too dark, too flat, or has weak colors.",
      "When you want to prepare a black-and-white, warmer, or cooler version of a video."
    ],
    intro: {
      input: "Video files.",
      output: "An MP4 file with an applied style or color correction."
    },
    fields: [
      {
        key: "styleMode",
        label: "Mode",
        type: "select",
        defaultValue: "No changes",
        options: ["No changes", "Black and white", "High-contrast black and white", "Sepia", "Vintage", "Stronger colors", "Weaker colors", "Brighter", "Darker", "Higher contrast", "Warmer image", "Cooler image", "Negative"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses a ready-made image style. No changes leaves the preset off, but manual adjustments can still work.",
        practicalExample: "Sepia or Vintage suit stylized footage, and Warmer image can help with cold lighting.",
        warnings: []
      },
      {
        key: "styleIntensity",
        label: "Effect intensity",
        type: "range",
        defaultValue: "100%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Defines how strongly the selected preset is applied.",
        practicalExample: "If the effect feels too strong, reduce the intensity to 40-70%.",
        warnings: []
      },
      {
        key: "brightnessAdjust",
        label: "Brightness",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -50, max: 50, step: 1 },
        unit: "%",
        required: true,
        explanation: "Further brightens or darkens the image. 0% means no additional correction.",
        practicalExample: "Use a positive value when the video is too dark.",
        warnings: ["Too much brightness can wash out bright parts of the image."]
      },
      {
        key: "contrastAdjust",
        label: "Contrast",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -50, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Increases or decreases the difference between bright and dark areas. 0% means no additional correction.",
        practicalExample: "A small increase helps when the image looks flat.",
        warnings: ["Too much contrast can hide details in shadows and highlights."]
      },
      {
        key: "saturationAdjust",
        label: "Saturation",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Adjusts color intensity. 0% means no additional correction.",
        practicalExample: "A negative value calms colors down, while a positive one makes them stronger.",
        warnings: ["Very high saturation can look unnatural."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same style and the same corrections will be applied to every file."
    },
    cpuLimit: {
      note: "Image filters require recalculating frames, so CPU limit is useful for long videos and larger queues."
    },
    warnings: ["Presets and manual corrections stack together, so strong settings can quickly produce an exaggerated effect."],
    tips: ["Set a preset first, then fine-tune brightness, contrast, and saturation gently."]
  },
  add_watermark: {
    title: "Add watermark",
    category: "video",
    summary: "This tab overlays a selected image as a watermark on a video. You can control its size, opacity, and position.",
    whenToUse: [
      "When you want to add a logo, signature, or author mark to a video.",
      "When you are preparing material for publishing and want to reduce the risk of unauthorized use.",
      "When you need the same graphic on many videos."
    ],
    intro: {
      input: "A video file and an additional image file for the watermark.",
      output: "An MP4 file with the watermark applied."
    },
    fields: [
      {
        key: "coverImage",
        label: "Watermark file",
        type: "file",
        defaultValue: "No file",
        options: ["image/*"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the image that will be placed on the video as a watermark.",
        practicalExample: "It is usually best to use a PNG logo, especially if it has a transparent background.",
        warnings: ["Without a selected image, no watermark will be added."]
      },
      {
        key: "watermarkPosition",
        label: "Watermark position",
        type: "select",
        defaultValue: "Top right corner",
        options: ["Top left corner", "Top right corner", "Bottom left corner", "Bottom right corner", "Manual with sliders"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses where the watermark appears in the frame.",
        practicalExample: "The top right corner often works well for a logo if it does not cover important parts of the video.",
        warnings: []
      },
      {
        key: "watermarkSize",
        label: "Watermark size",
        type: "range",
        defaultValue: "18%",
        options: null,
        range: { min: 1, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Defines the watermark size relative to the video. The image keeps its proportions and you control the scale.",
        practicalExample: "For a logo, 10-20% is usually a good place to start.",
        warnings: ["A watermark that is too large can cover the video content."]
      },
      {
        key: "watermarkOpacity",
        label: "Opacity",
        type: "range",
        defaultValue: "90%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Controls how visible the watermark is. A lower value means a more transparent mark.",
        practicalExample: "60-80% can look more subtle than full visibility.",
        warnings: ["0% makes the watermark invisible."]
      },
      {
        key: "watermarkX",
        label: "X position",
        type: "range",
        defaultValue: "100%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Sets the horizontal position when manual mode is selected.",
        practicalExample: "100% moves the mark toward the right edge.",
        warnings: ["This field is visible only in manual position mode."]
      },
      {
        key: "watermarkY",
        label: "Y position",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Sets the vertical position when manual mode is selected.",
        practicalExample: "0% means near the top of the frame, and higher values move the mark lower.",
        warnings: ["This field is visible only in manual position mode."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same selected watermark, size, opacity, and position will be used for the whole queue."
    },
    cpuLimit: {
      note: "Adding a watermark requires recalculating the image, so CPU limit is useful especially for longer videos."
    },
    warnings: ["Check that the watermark does not cover subtitles, faces, or important parts of the frame."],
    tips: ["If the watermark should look elegant, a smaller size and a little transparency usually work best."]
  },
  burn_subtitles: {
    title: "Burn subtitles",
    category: "video",
    summary: "This tab burns subtitles directly into the video image. After processing, the subtitles become part of the image, not a separate track that can be turned on or off.",
    whenToUse: [
      "When you want to be sure subtitles are visible in every player.",
      "When you publish a video somewhere that does not support separate subtitle files.",
      "When you want a ready-made version of the video with subtitles permanently included."
    ],
    intro: {
      input: "A video file and an SRT, VTT, or ASS subtitle file.",
      output: "An MP4 file with subtitles burned into the image."
    },
    fields: [
      {
        key: "subtitles",
        label: "Subtitle file",
        type: "file",
        defaultValue: "No file",
        options: [".srt", ".vtt", ".ass"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the subtitle file that will be burned into the video image.",
        practicalExample: "Choose an SRT file that matches the timing of the video.",
        warnings: ["If the subtitle timing does not match the video, subtitles will appear at the wrong moments."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the app uses the chosen subtitle file according to the current tab logic. It works best when one subtitle file really fits the processed videos."
    },
    cpuLimit: {
      note: "Burning subtitles requires re-encoding the image, so CPU limit can be helpful for longer material."
    },
    warnings: ["After subtitles are burned in, they cannot be turned off in the player because they become part of the image."],
    tips: ["Before processing many files, check one sample first to confirm subtitle timing and appearance."]
  },
  video_speed: {
    title: "Change video speed",
    category: "video",
    summary: "This tab speeds up or slows down a video. If the video has audio, the app also adjusts the audio tempo.",
    whenToUse: [
      "When you want to make a faster version of a recording.",
      "When you need to slow material down to see details more easily.",
      "When you want a speed-up or slow-down effect without manual editing."
    ],
    intro: {
      input: "Video files.",
      output: "An MP4 file with changed video speed and adjusted audio when audio is present."
    },
    fields: [
      {
        key: "speed",
        label: "Speed change",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Controls speed relative to the original. 0% means no change, negative values slow the video down, and positive values speed it up.",
        practicalExample: "+50% creates clearly faster footage, while negative values give slower motion.",
        warnings: ["Extreme values can produce less natural motion or sound."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many videos, the same speed change will be applied to every file."
    },
    cpuLimit: {
      note: "Changing speed requires recalculating the image and sometimes audio, so CPU limit helps with many or long videos."
    },
    warnings: ["Do not treat extreme slowing as freezing the video. It is only the slowest range available in the app."],
    tips: ["For natural-looking changes, it is usually best to start with smaller values such as -25% or +25%."]
  },
  convert_audio: {
    title: "Audio format and settings",
    category: "audio",
    summary: "This tab changes the audio format and basic sound settings such as volume, sample rate, and bitrate.",
    whenToUse: [
      "When you want to convert audio to MP3, WAV, FLAC, AAC, M4A, Opus, OGG, or AIFF.",
      "When the file is too large and you want to choose a different format or bitrate.",
      "When you want to normalize loudness or gently boost the recording level."
    ],
    intro: {
      input: "Audio files, for example MP3, WAV, FLAC, OGG, Opus, AAC, M4A, AIFF, or WMA.",
      output: "An audio file in the selected format."
    },
    fields: [
      {
        key: "audioFormat",
        label: "Target format",
        type: "select",
        defaultValue: "MP3",
        options: ["MP3", "WAV", "FLAC", "OGG Vorbis", "Opus", "AAC", "M4A", "AIFF"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the output file format. Different formats offer different compatibility, quality, and file size.",
        practicalExample: "MP3 is a solid everyday choice, while WAV or FLAC are more common for audio work or archiving.",
        warnings: ["Opus and OGG are good for compression, but compatibility depends on the app or device."]
      },
      {
        key: "normalizeLoudness",
        label: "Loudness normalization",
        type: "checkbox",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Attempts to bring the perceived loudness of the recording to a more predictable level.",
        practicalExample: "Turn normalization on when files from different sources have very different loudness.",
        warnings: ["Normalization changes the recording level, so it is worth listening to the result for important material."]
      },
      {
        key: "volumeBoostPercent",
        label: "Increase volume",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 200, step: 5 },
        unit: "%",
        required: true,
        explanation: "Adds extra volume boost. 0% means no manual increase.",
        practicalExample: "Use a small boost when the recording is too quiet even though it plays back correctly.",
        warnings: ["Too much boost can cause clipping, which means unpleasant distortion."]
      },
      {
        key: "outputSampleRate",
        label: "Output sample rate",
        type: "select",
        defaultValue: "44100 Hz for MP3",
        options: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
        range: null,
        unit: "Hz",
        required: true,
        explanation: "Sets the sample rate, which is how many times per second the audio signal is stored. The app validates availability depending on the selected format.",
        practicalExample: "44.1 kHz is typical for music, while 48 kHz is common in video-related material.",
        warnings: ["Not every format supports every sample rate."]
      },
      {
        key: "bitrate",
        label: "Audio bitrate",
        type: "select",
        defaultValue: "320k",
        options: ["96k", "128k", "160k", "192k", "256k", "320k"],
        range: null,
        unit: "kb/s",
        required: true,
        explanation: "Affects file size and quality in lossy formats. Higher bitrate usually means better sound and a larger file.",
        practicalExample: "192k is often enough for speech, while 256k or 320k is more common for music.",
        warnings: ["Bitrate does not mean exactly the same thing for every format."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many audio files, the same format and parameter settings will be applied to the whole queue."
    },
    cpuLimit: {
      note: "Audio conversion is usually lighter than video, but with a large number of files CPU limit still helps you keep working comfortably on the computer."
    },
    warnings: ["Do not boost volume blindly for important recordings, because it is easy to introduce distortion."],
    tips: ["For everyday use, it is easiest to start with MP3 or M4A, and choose WAV or FLAC when you want more control over quality."]
  },
  trim_audio: {
    title: "Trim audio",
    category: "audio",
    summary: "This tab cuts a section from an audio file starting at the chosen time and lasting for the specified duration.",
    whenToUse: [
      "When you want to keep only a selected part of a recording.",
      "When you are preparing a short clip from speech, music, or a sound effect.",
      "When you want to remove silence from the beginning or end of a file."
    ],
    intro: {
      input: "Audio files.",
      output: "An MP3 file containing the selected audio section."
    },
    fields: [
      {
        key: "startTime",
        label: "Start time",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "The moment where the saved section starts.",
        practicalExample: "00:02:10 starts the clip at 2 minutes and 10 seconds.",
        warnings: ["The format must be HH:MM:SS."]
      },
      {
        key: "duration",
        label: "Duration",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "The length of the section to save. This is not the ending time.",
        practicalExample: "A duration of 00:00:30 saves about 30 seconds of audio.",
        warnings: ["When processing many files, make sure each one is long enough."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many files, the same start time and the same duration will be used for each recording."
    },
    cpuLimit: {
      note: "Audio trimming is usually quite light, but CPU limit can still help with large queues."
    },
    warnings: ["Duration means the length of the section, not the ending timestamp."],
    tips: ["It helps to listen to the recording first and note the exact starting moment before entering the time."]
  },
  audio_settings: {
    title: "Audio settings",
    category: "audio",
    summary: "This tab combines a few simple audio operations: changing channels, reversing the recording, and adding fade in and fade out.",
    whenToUse: [
      "When you want to change audio to mono or stereo.",
      "When you need to reverse a recording from end to start.",
      "When you want to add a soft fade in or a fade out at the end."
    ],
    intro: {
      input: "Audio files.",
      output: "An MP3 file with the selected audio settings."
    },
    fields: [
      {
        key: "audioChannelMode",
        label: "Audio channels",
        type: "select",
        defaultValue: "No change",
        options: ["No change", "Mono", "Stereo"],
        range: null,
        unit: null,
        required: true,
        explanation: "Determines whether the channel layout should stay as it is or be changed to mono or stereo.",
        practicalExample: "Mono can work well for speech when you want a simpler file and want to avoid channel differences.",
        warnings: []
      },
      {
        key: "reverseAudioEnabled",
        label: "Reverse audio",
        type: "checkbox",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Plays the recording from the end back to the beginning.",
        practicalExample: "Useful for creative effects and sound experiments.",
        warnings: ["Reversed audio is usually not suitable for normal speech listening."]
      },
      {
        key: "fadeInDuration",
        label: "Fade in",
        type: "range",
        defaultValue: "0 s",
        options: null,
        range: { min: 0, max: 30, step: 0.1 },
        unit: "s",
        required: true,
        explanation: "Adds a gradual rise in volume at the beginning of the recording.",
        practicalExample: "A 1-2 second fade in helps avoid a sudden start of the sound.",
        warnings: []
      },
      {
        key: "fadeOutDuration",
        label: "Fade out",
        type: "range",
        defaultValue: "0 s",
        options: null,
        range: { min: 0, max: 30, step: 0.1 },
        unit: "s",
        required: true,
        explanation: "Adds a gradual fade to silence at the end of the recording.",
        practicalExample: "A few seconds of fade out works well for music or recordings without a natural ending.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many files, the same channel, reverse, and fade settings will be applied to every recording."
    },
    cpuLimit: {
      note: "These operations are usually moderately light, but with many files a lower CPU limit can help keep the computer responsive."
    },
    warnings: ["The app may require at least one real change instead of running an empty operation."],
    tips: ["You can combine several settings in one pass, for example stereo to mono together with fade out."]
  },
  add_metadata: {
    title: "Add metadata",
    category: "audio",
    summary: "This tab lets you add, update, or remove audio metadata such as artist, title, date, genre, and cover image.",
    whenToUse: [
      "When you want to organize a music or recording library.",
      "When files are missing titles, artists, or cover images.",
      "When you want to remove the cover image or clear all metadata from a file."
    ],
    intro: {
      input: "Audio files and an optional cover image.",
      output: "An audio file with added, changed, or removed metadata."
    },
    fields: [
      {
        key: "coverImage",
        label: "Cover image file",
        type: "file",
        defaultValue: "No file",
        options: ["image/*"],
        range: null,
        unit: null,
        required: false,
        explanation: "Chooses the image that should be saved as the cover image for the audio file.",
        practicalExample: "Choose one shared album cover for several tracks from the same release.",
        warnings: ["Not every format and player handles cover images in exactly the same way."]
      },
      {
        key: "metadataArtist",
        label: "Artist",
        type: "text",
        defaultValue: "Empty",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "The name of the performer, author, or source of the recording.",
        practicalExample: "Enter the band name, podcaster, or author of the recording.",
        warnings: []
      },
      {
        key: "metadataTitle",
        label: "Title",
        type: "text",
        defaultValue: "Empty",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "The title of the track or recording.",
        practicalExample: "For a single file, enter the proper recording title.",
        warnings: ["With many files, the same title rarely makes sense for every track."]
      },
      {
        key: "metadataReleaseDate",
        label: "Release date",
        type: "text",
        defaultValue: "Empty",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "The release date or year stored in metadata.",
        practicalExample: "You can enter 2024 or 2024-05-11, depending on how you want to organize the files.",
        warnings: ["Not every format stores the date in exactly the same way."]
      },
      {
        key: "metadataGenre",
        label: "Genre",
        type: "text",
        defaultValue: "Empty",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "The music genre or recording category.",
        practicalExample: "Enter Podcast, Rock, Audiobook, or your own category.",
        warnings: []
      },
      {
        key: "removeCover",
        label: "Remove cover image",
        type: "checkbox",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Removes the cover image from the file if the format and file contain one.",
        practicalExample: "Use this when the file has the wrong or unnecessary artwork.",
        warnings: ["Do not turn this on together with adding a new cover image if your goal is to keep the cover."]
      },
      {
        key: "removeAllMetadata",
        label: "Remove all metadata",
        type: "checkbox",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Clears metadata from the file, meaning the descriptive information stored inside the audio.",
        practicalExample: "Useful when you want to remove old or incorrect descriptions before sharing the file.",
        warnings: ["This can remove information needed to organize your library, such as artist, album, title, or date."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many files, the app opens a separate metadata and cover modal. That matters because one shared cover can fit a whole album, but track titles usually need to be set individually."
    },
    cpuLimit: {
      note: "Changing metadata is usually not very heavy, but with many files a lower CPU limit can reduce short bursts of computer load."
    },
    warnings: ["Removing all metadata is hard to undo without the original information, so use that option deliberately."],
    tips: ["For albums, set a shared artist and cover image, but titles are usually best adjusted separately for each file."]
  },
  audio_speed: {
    title: "Change audio speed",
    category: "audio",
    summary: "This tab changes the playback tempo of audio. Slower tempo makes the file longer, and faster tempo makes it shorter.",
    whenToUse: [
      "When you want to slow a recording down for listening or analysis.",
      "When you want to speed up speech, a podcast, or a voice note.",
      "When you need to match the audio length to another piece of material."
    ],
    intro: {
      input: "Audio files.",
      output: "An MP3 file with changed audio tempo."
    },
    fields: [
      {
        key: "speed",
        label: "Speed",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -50, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Changes tempo relative to the original. 0% means no change, negative values slow it down, and positive values speed it up.",
        practicalExample: "-25% gives slower audio, while +50% gives faster playback.",
        warnings: ["Extreme values can sound unnatural, especially with music and voice."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many files, the same tempo change will be applied to every recording."
    },
    cpuLimit: {
      note: "Changing audio tempo is moderately light, but with many long recordings CPU limit can make the app more comfortable to use."
    },
    warnings: ["Faster tempo shortens the file and slower tempo makes it longer. That is the normal behavior of this operation."],
    tips: ["For speech, it is usually best to start with small changes so the result still sounds natural."]
  },
  resize_image: {
    title: "Size and format",
    category: "image",
    summary: "This tab changes the aspect ratio, size, and format of an image. If the aspect ratio does not fit, the app may ask you to choose a crop.",
    whenToUse: [
      "When you want to prepare an image for social media, a website, or a thumbnail.",
      "When you need to change the image format.",
      "When several photos should have the same size and aspect ratio."
    ],
    intro: {
      input: "Image files such as PNG, JPG, JPEG, WebP, BMP, GIF, or TIFF.",
      output: "An image in the selected size and format."
    },
    fields: [
      {
        key: "imageAspectRatio",
        label: "Aspect ratio",
        type: "select",
        defaultValue: "1:1",
        options: ["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3", "5:4", "4:5", "21:9", "9:21", "2:1", "1:2", "18:9", "9:18", "19.5:9", "9:19.5", "20:9", "9:20", "5:7", "7:5"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the target aspect ratio, meaning the relationship between width and height.",
        practicalExample: "1:1 works well for square thumbnails, while 9:16 suits vertical content on a phone.",
        warnings: ["Changing the aspect ratio may require cropping."]
      },
      {
        key: "imageResizePreset",
        label: "Target size",
        type: "select",
        defaultValue: "1080x1080",
        options: ["Presets based on aspect ratio", "Manual"],
        range: null,
        unit: "px",
        required: true,
        explanation: "Chooses a ready-made size that matches the selected aspect ratio or switches to manual size mode.",
        practicalExample: "For a 1:1 ratio, you can choose 1080x1080 for a general-purpose graphic.",
        warnings: []
      },
      {
        key: "imageCustomWidth",
        label: "Manual width",
        type: "number",
        defaultValue: "1920",
        options: null,
        range: { min: 1, max: 8192 },
        unit: "px",
        required: true,
        explanation: "Lets you enter your own width in manual mode.",
        practicalExample: "Enter 1200 if you need an image that is 1200 pixels wide.",
        warnings: ["This field is used only in manual size mode."]
      },
      {
        key: "imageCustomHeight",
        label: "Manual height",
        type: "number",
        defaultValue: "1080",
        options: null,
        range: { min: 1, max: 8192 },
        unit: "px",
        required: true,
        explanation: "Lets you enter your own height in manual mode.",
        practicalExample: "Enter 630 if you are preparing a 1200x630 image.",
        warnings: ["This field is used only in manual size mode."]
      },
      {
        key: "imageOutputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "PNG",
        options: ["JPG", "PNG", "WebP", "BMP", "TIFF"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the saved image format.",
        practicalExample: "JPG is good for photos, PNG for quality and transparency, and WebP for the web.",
        warnings: ["BMP and TIFF are more specialized and can create larger files."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many images, the same aspect ratio, size, and format will be used for the whole queue. If images need cropping, the app may show a crop queue."
    },
    cpuLimit: {
      note: "Resizing images is usually fast, but with large photos or many files CPU limit can still reduce the load."
    },
    warnings: ["Cropping can remove parts of the image, so it is worth confirming the crop deliberately."],
    tips: ["For the web, WebP or JPG is often a good choice, and for graphics with transparency PNG works well."]
  },
  rotate_image: {
    title: "Rotate and flip",
    category: "image",
    summary: "This tab rotates an image and lets you flip it horizontally or vertically.",
    whenToUse: [
      "When a photo has the wrong orientation.",
      "When you need to rotate a graphic by 90 or 180 degrees.",
      "When you want to create a horizontal or vertical mirror effect."
    ],
    intro: {
      input: "Image files.",
      output: "A PNG file with the image rotated or flipped."
    },
    fields: [
      {
        key: "rotation",
        label: "Rotation",
        type: "select",
        defaultValue: "None",
        options: ["None", "90Â° right", "90Â° left", "180Â°"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the image rotation.",
        practicalExample: "Use 90Â° right if the photo is tilted to the left.",
        warnings: []
      },
      {
        key: "flipHorizontal",
        label: "Horizontal flip",
        type: "checkbox",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Flips the image like a mirror across the horizontal axis.",
        practicalExample: "Useful when you want to reverse the viewing direction or composition.",
        warnings: []
      },
      {
        key: "flipVertical",
        label: "Vertical flip",
        type: "checkbox",
        defaultValue: "Off",
        options: ["Off", "On"],
        range: null,
        unit: null,
        required: false,
        explanation: "Turns the image upside down.",
        practicalExample: "Use it when the image was saved upside down or when you want a vertical mirror effect.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many images, the same rotation and the same flip settings will be applied to all files."
    },
    cpuLimit: {
      note: "This operation is usually light, but with very large images or many files CPU limit can still help."
    },
    warnings: ["Before batch processing, make sure all images need the same rotation."],
    tips: ["You can combine rotation and flipping if that is the effect you need."]
  },
  grayscale_image: {
    title: "Black and white",
    category: "image",
    summary: "This tab converts an image to black and white and lets you adjust the style of the effect and extra corrections.",
    whenToUse: [
      "When you want to prepare a black-and-white version of a photo.",
      "When the image should have a stronger, softer, or darker style.",
      "When you want to quickly fine-tune contrast and brightness after conversion."
    ],
    intro: {
      input: "Image files.",
      output: "A PNG file with a black-and-white effect."
    },
    fields: [
      {
        key: "blackWhiteMode",
        label: "Effect mode",
        type: "select",
        defaultValue: "Classic",
        options: ["Classic", "Bright", "High contrast", "Dark", "Soft"],
        range: null,
        unit: null,
        required: true,
        explanation: "Chooses the character of the black-and-white conversion.",
        practicalExample: "High contrast works for a stronger effect, while Soft gives a gentler look.",
        warnings: []
      },
      {
        key: "blackWhiteIntensity",
        label: "Intensity",
        type: "range",
        defaultValue: "100%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Controls how strong the black-and-white effect is.",
        practicalExample: "100% gives the full effect, while lower values keep more of the image's original character.",
        warnings: []
      },
      {
        key: "blackWhiteContrast",
        label: "Contrast",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Further increases or decreases contrast after the effect is applied.",
        practicalExample: "Add a little contrast when the black-and-white image looks too flat.",
        warnings: ["Too much contrast can hide details."]
      },
      {
        key: "blackWhiteBrightness",
        label: "Brightness",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Further brightens or darkens the result.",
        practicalExample: "Use a positive value if the photo becomes too dark after conversion.",
        warnings: ["Too much brightness can blow out bright areas."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many images, the same mode and the same corrections will be applied to the whole queue."
    },
    cpuLimit: {
      note: "With many large photos, CPU limit can help reduce the load, although single images are usually processed quickly."
    },
    warnings: ["Strong brightness and contrast corrections can change the character of the photo very quickly."],
    tips: ["Choose the effect mode first, then fine-tune intensity, contrast, and brightness."]
  },
  sharpness_image: {
    title: "Sharpness",
    category: "image",
    summary: "This tab lets you sharpen an image or blur it. Both adjustments should be used deliberately because they affect details and edges.",
    whenToUse: [
      "When a photo looks too soft and you want to bring out more detail.",
      "When you want to soften the image with blur.",
      "When you need a simple sharpness correction without opening a graphics editor."
    ],
    intro: {
      input: "Image files.",
      output: "A PNG file with sharpening, blur, or a combination of both."
    },
    fields: [
      {
        key: "sharpenAmount",
        label: "Sharpening",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Enhances edges and details so the image can look sharper.",
        practicalExample: "Use a small value when a photo is slightly soft.",
        warnings: ["Too much sharpening can create unnatural halos and noise."]
      },
      {
        key: "blurStrength",
        label: "Blur",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Softens the image and reduces visible detail.",
        practicalExample: "Use blur when you want to soften the image or create a gentler look.",
        warnings: ["Heavy blur quickly removes detail from the image."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "With many images, the same sharpening and blur values will be applied to all files."
    },
    cpuLimit: {
      note: "Sharpening and blur filters are usually fast for single images, but CPU limit can help with a larger queue."
    },
    warnings: ["Using strong sharpening and strong blur at the same time can produce a less predictable result."],
    tips: ["In most cases it is better to choose one main direction: either sharpening or blur."]
  }
};
