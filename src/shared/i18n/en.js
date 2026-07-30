export const en = {
  app: {
    name: "Media by Outlaw2082",
    sidebar: {
      categories: "Categories"
    },
    language: {
      label: "Language",
      polish: "Polish",
      english: "English"
    }
  },
  common: {
    close: "Close",
    cancel: "Cancel",
    continue: "Continue",
    reset: "Reset",
    selectPlaceholder: "Choose..."
  },
  files: {
    sectionTitle: "Files",
    inputLabel: "Input files",
    choosePlaceholder: "Click to choose files...",
    selectedCount: "Files selected: {count}"
  },
  output: {
    label: "Output folder",
    choosePlaceholder: "Click to choose an output folder..."
  },
  help: {
    button: "Show instructions for this tab",
    modalKicker: "Tab instructions"
  },
  helpModal: {
    inputLabel: "Input",
    outputLabel: "Output",
    scopeTitle: "Scope",
    whenToUseTitle: "When to use",
    parametersTitle: "Parameters",
    batchProcessingTitle: "Batch processing",
    notesAndLimitsTitle: "Notes and limits",
    notesTitle: "Notes",
    tipsTitle: "Tips",
    fieldFallback: "Field",
    exampleLabel: "Example",
    typeLabel: "Type",
    defaultLabel: "Default",
    rangeLabel: "Range",
    optionsLabel: "Options",
    unitLabel: "Unit",
    requiredLabel: "Required",
    optionalLabel: "Optional"
  },
  processing: {
    sectionTitle: "Processing",
    parametersTitle: "Operation parameters",
    operationPrefix: "Operation",
    parametersPrefix: "Operation parameters",
    startButton: "Start processing",
    cpuLimitLabel: "CPU limit",
    cpuLimitHelp: "100% means full power. A lower value reduces computer load, but processing takes longer."
  },
  status: {
    label: "Status",
    renameLabel: "New file name",
    renamePlaceholder: "Enter a new name without the extension"
  },
  runtime: {
    status: {
      ready: "Ready.",
      readyToStart: "Ready to start.",
      resetReady: "Reset. Ready to start.",
      preparing: "Preparing job...",
      starting: "Starting processing...",
      processing: "Processing...",
      processingFile: "Processing: {fileName}",
      processingFileProgress: "Processing file {current} of {total}: {fileName}",
      success: "Completed successfully.",
      successBadge: "Success",
      cancelling: "Cancelling...",
      cancelled: "Cancelled."
    },
    error: {
      processingFailed: "An error occurred during processing.",
      processingFailedWithDetails: "An error occurred during processing: {error}",
      readOrientationFailed: "Could not read the video parameters needed to verify orientation."
    },
    files: {
      chooseFile: "Choose file...",
      selectSupportTitle: "Choose file: {fieldLabel}",
      pickFailed: "Could not select files.",
      pickSupportFailed: "Could not select the support file."
    },
    output: {
      pickFolderFailed: "Could not select the folder."
    },
    conflict: {
      autoNameGenerationFailed: "Could not generate a unique output file name.",
      autoNamePrepareFailed: "Could not prepare a unique output file name.",
      renamePrompt: "The file {fileName} already exists. Enter a new file name without the extension.",
      invalidManualName: "Enter a valid file name without forbidden characters.",
      occupiedName: "The name {fileName} is already taken. Enter another one.",
      renameQuestion: "The file {fileName} already exists. Do you want to change its name?"
    },
    validation: {
      noOperation: "Select an operation.",
      noInputFiles: "Select at least one input file.",
      noOutputDir: "Select an output folder.",
      selectFileForField: "Select a file for: {fieldLabel}.",
      requiredField: "Fill in the field: {fieldLabel}.",
      invalidTimecode: "The {fieldLabel} field must use the HH:MM:SS format.",
      invalidNumber: "The {fieldLabel} field must be a number.",
      minValue: "The {fieldLabel} field must be at least {min}.",
      maxValue: "The {fieldLabel} field must be no greater than {max}.",
      audioSpeedRange: "For {operation}, the allowed range is {min}-{max}.",
      invalidGifFps: "Choose a valid FPS value for the animation.",
      invalidGifResolution: "Choose a valid animation resolution.",
      cropRequiredForFile: "The image {fileName} needs an approved crop frame.",
      cropRequiredCount: "Not all images have been cropped. Remaining: {count}.",
      digitsOnlyReleaseDate: "Enter digits only in the Release date field."
    },
    outputName: {
      empty: "The output file name cannot be empty.",
      invalidCharacters: "The output file name contains invalid Windows characters."
    },
    warnings: {
      gifWebp: "WebP usually creates a smaller file with better quality than GIF, but high FPS and high resolution can still put heavy load on the computer.",
      gifVeryHeavy: "Very heavy settings: a high-FPS, high-resolution GIF can use a lot of RAM, take a long time to process, and create a huge file. On a weaker computer, the app or built-in processing module may run very slowly.",
      gifHeavy: "Warning: these settings can significantly increase RAM usage, processing time, and GIF file size.",
      gifMedium: "Note: higher FPS or higher resolution will increase file size and processing time.",
      extractAudioUpscale: "The selected bitrate is higher than the original audio bitrate. The file will be saved with the selected bitrate, but this will not improve the quality of the source recording."
    },
    info: {
      trimVideoDurationReadFailed: "{fileName}: could not read video duration",
      trimVideoSingleDuration: "Video duration: {duration}",
      trimVideoDurationsTitle: "Video durations:"
    },
    reports: {
      fileHadNoAudio: "{fileName}: this file had no audio.",
      oneFileFailed: "One file was not processed because of an error.",
      someFilesFailed: "Some files were not processed because of errors.",
      metadataWarnings: "{details}",
      metadataMissingTextFields: "text fields",
      metadataMissingCover: "cover image",
      metadataMissingCoverRemoval: "cover removal"
    },
    compatibility: {
      metadataBlockedCompact: "Copied without adding metadata: {names}.",
      metadataBlockedFull: "The selected metadata changes cannot be applied to these files, so they will only be copied without changes: {names}.",
      metadataPartialCompact: "Metadata partially skipped: {details}.",
      metadataPartialFull: "These files will accept only some of the selected metadata: {details}.",
      metadataPartialItem: "{fileName} (skipped: {parts})",
      metadataContinueQuestion: "{message} Continue and skip these limits for the indicated files?"
    },
    crop: {
      sourceAspect: "Source aspect ratio: {aspectRatio}.",
      analyzingTitle: "Analyzing photos",
      analyzingBody: "Loaded {count} files. Checking dimensions, aspect ratios, and formats.",
      batchLoadedTitle: "Loaded {count} photos",
      mixedAspects: "Files have different aspect ratios.",
      mixedDimensions: "Files have different dimensions.",
      sharedOutputFormat: "The output format will be shared for the whole operation.",
      cropNotRequiredForRatio: "Cropping is not required for the selected aspect ratio.",
      cropNotRequiredTitle: "Cropping is not required",
      cropAspectMatches: "The photo and selected size have matching aspect ratios.",
      cropReadyTitle: "Cropping ready",
      prepareCropTitle: "Prepare cropping",
      frameSelectedTitle: "Crop frame selected",
      selectFrameTitle: "Select a crop frame",
      confirmedFrames: "Confirmed crops: {ready}/{total}.",
      batchPendingSummary: "To crop: {pending}. No crop needed: {ready}. {action}",
      chooseCommonRatio: "Choose one target aspect ratio and open the queue.",
      openCropQueue: "Open the crop queue.",
      singlePendingSummary: "To confirm: {missing}/{total}. Processing will not start without this.",
      queueButton: "Crop queue",
      changeFrame: "Change crop",
      selectFrame: "Select crop",
      statusReady: "Not required",
      statusPending: "To crop",
      statusCropped: "Cropped",
      statusError: "Error",
      queueSummary: "Files: {total}. To crop: {pending}. Cropped: {cropped}. Not required: {ready}.",
      queuePendingMeta: "Remaining to crop: {pending}.",
      queueReadyMeta: "All photos are ready.",
      cropMissing: "Crop missing",
      finish: "Finish",
      noData: "No data",
      unknown: "Unknown",
      queueItemMeta: "Source: {dimensions} | Aspect ratio: {aspectRatio}",
      readyToProcess: "Cropping is ready. You can start processing.",
      modalDescription: "{fileName} - choose the area for aspect ratio {aspectRatio}.",
      modalMetaWithTarget: "Source: {sourceWidth}x{sourceHeight}  |  Output: {targetWidth}x{targetHeight}",
      modalMetaWithAspect: "Source: {sourceWidth}x{sourceHeight}  |  Aspect ratio: {aspectRatio}",
      readSelectedFrameFailed: "Could not read the selected crop frame.",
      savedWithRemaining: "Crop saved. Photos remaining to confirm: {remaining}.",
      savedReady: "Crop saved. You can start processing.",
      aspectChangeRequiresCrop: "Changing the aspect ratio requires confirming the crop before processing.",
      aspectChangedReset: "Target aspect ratio changed. Crops need to be set again.",
      queueResetAfterFiles: "New files loaded. The crop queue has been reset."
    },
    metadata: {
      coverSelectedFallback: "Selected cover image",
      coverRemove: "Remove cover image",
      keepExisting: "No change",
      modalError: "{message}",
      fileError: "{fileName}: {message}",
      releaseDateDigitsOnlyForFile: "{fileName}: enter digits only in the Release date field.",
      coverRequiredForFile: "{fileName}: choose a cover image file or clear the setting.",
      duplicateOutputName: "Two files have the same output file name.",
      singleOutputNameQuestion: "Do you want to change the output file name? Leave metadata fields empty if they should stay as in the original.",
      modalSummary: "Set data separately for each file. Empty fields keep the original values.",
      coverMeta: "Cover image: {summary}",
      outputName: "Output file name",
      artist: "Artist",
      title: "Title",
      releaseDate: "Release date",
      genre: "Genre",
      noChangePlaceholder: "No change",
      chooseCover: "Choose cover image",
      clearSetting: "Clear setting",
      selectCoverDialogTitle: "Choose file: Cover image for file",
      chooseCoverFailed: "Could not choose a cover image for the file.",
      digitsOnly: "Enter digits only."
    },
    misc: {
      speedPrefix: "Speed",
      intensityPrefix: "Intensity",
      brightnessPrefix: "Brightness",
      contrastPrefix: "Contrast",
      saturationPrefix: "Saturation"
    },
    notice: {
      cancel: "Cancel",
      continue: "Continue",
      yes: "Yes",
      no: "No",
      saveName: "Save name",
      keepName: "Keep name",
      saveNameAndContinue: "Save name and continue",
      close: "Close"
    }
  },
  crop: {
    queue: {
      kicker: "Photo cropping",
      title: "Crop queue"
    },
    modal: {
      kicker: "Image cropping",
      title: "Choose the photo area"
    },
    imageAlt: "Preview of the photo being cropped"
  },
  metadata: {
    kicker: "Enter metadata",
    title: "Metadata for files",
    footerNote: "The output file name does not change the audio metadata."
  },
  categories: {
    video: "Video",
    audio: "Audio",
    image: "Images"
  },
  operations: {
    convert_video: {
      label: "Format and quality",
      description: "Change the video format, codec, and bitrate. After loading files, the app detects the source bitrate and can keep separate bitrates for different files."
    },
    video_to_gif: {
      label: "Video to GIF",
      description: "Create an animated GIF or WebP from a video file. Choose FPS and resolution carefully: higher values create larger files and put more load on the computer."
    },
    resize_video: {
      label: "Change resolution",
      description: "Resize a video to the selected resolution preset and save it in the chosen file format."
    },
    trim_video: {
      label: "Trim video",
      description: "Cut a video segment from the selected start time for the selected duration."
    },
    extract_audio: {
      label: "Extract audio",
      description: "Extract audio from a video or remove sound from a video without changing the image when the input format allows it."
    },
    rotate_video: {
      label: "Rotate video",
      description: "Rotate the video image and save the result as MP4."
    },
    grayscale_video: {
      label: "Video color and style",
      description: "Apply color presets or small video image corrections.",
      helpText: "Apply a color preset or small image corrections. By default, the image is not changed."
    },
    add_watermark: {
      label: "Add watermark",
      description: "Add the selected image as a watermark in the corner of the video.",
      helpText: "Adds an image as a watermark. You can set its size, opacity, and position in the frame."
    },
    burn_subtitles: {
      label: "Burn subtitles",
      description: "Burn subtitles directly into the video image and save the result as MP4. Supported subtitle files: SRT, VTT, and ASS.",
      helpText: "Burns subtitles directly into the video image and saves the result as MP4. Supported subtitle files: SRT, VTT, and ASS."
    },
    video_speed: {
      label: "Change video speed",
      description: "Change the video speed and, if the file has audio, adjust the audio tempo too."
    },
    convert_audio: {
      label: "Audio format and settings",
      description: "Change the audio format, sample rate, and bitrate when the selected format supports it. You can also enable loudness normalization and boost the level manually."
    },
    trim_audio: {
      label: "Trim audio",
      description: "Cut an audio segment from the selected start time for the selected duration."
    },
    audio_settings: {
      label: "Audio settings",
      description: "Combine channel changes, reverse, fade in, and fade out in one processing run."
    },
    add_metadata: {
      label: "Add metadata",
      description: "Set metadata and overwrite only selected fields while preserving the rest of the file data where possible."
    },
    audio_speed: {
      label: "Change audio speed",
      description: "Change the audio tempo in the 0.5-2.0 range."
    },
    resize_image: {
      label: "Size and format",
      description: "Change the image size, aspect ratio, and format. In manual size mode, the second value is calculated from the aspect ratio."
    },
    rotate_image: {
      label: "Rotate and flip",
      description: "Rotate an image, flip it horizontally or vertically, and save the result as PNG."
    },
    grayscale_image: {
      label: "Black and white",
      description: "Convert an image to black and white and choose the effect style.",
      helpText: "Converts an image to black and white and lets you choose the effect style."
    },
    sharpness_image: {
      label: "Sharpness",
      description: "Combine blur and sharpening in one image processing run."
    }
  },
  fields: {
    width: { label: "Width (px)" },
    height: { label: "Height (px)" },
    videoFormat: { label: "Target format" },
    videoCodec: { label: "Video codec" },
    videoBitrate: { label: "Video bitrate" },
    imageAspectRatio: { label: "Aspect ratio" },
    imageResizePreset: { label: "Target size" },
    imageCustomWidth: { label: "Custom width (px)" },
    imageCustomHeight: { label: "Custom height (px)" },
    imageOutputFormat: { label: "Output format" },
    resolutionPreset: { label: "Resolution preset" },
    resizeVideoFormat: { label: "Output format" },
    gifFpsPreset: { label: "Frames per second (FPS)" },
    gifResolutionPreset: { label: "GIF/WebP resolution" },
    gifExportWebp: { label: "WebP instead of GIF" },
    extractAudioAction: { label: "Action" },
    extractAudioFormat: { label: "Audio format" },
    extractAudioBitrate: { label: "Bitrate" },
    startTime: { label: "Start time (HH:MM:SS)" },
    duration: { label: "Duration (HH:MM:SS)" },
    audioFormat: { label: "Target format" },
    normalizeLoudness: { label: "Loudness normalization", checkboxLabel: "Enable normalization" },
    volumeBoostPercent: { label: "Increase volume" },
    bitrate: { label: "Audio bitrate" },
    outputSampleRate: { label: "Output sample rate" },
    coverImage: { label: "Image file", placeholder: "Choose an image..." },
    metadataArtist: { label: "Artist", placeholder: "Enter artist..." },
    metadataTitle: { label: "Title", placeholder: "Enter title..." },
    metadataReleaseDate: { label: "Release date", placeholder: "E.g. 2024 or 2024-05-11..." },
    metadataGenre: { label: "Genre", placeholder: "Enter genre..." },
    removeCover: { label: "Remove cover", checkboxLabel: "Remove cover" },
    removeAllMetadata: { label: "Remove all metadata", checkboxLabel: "Remove all metadata" },
    watermarkPosition: { label: "Watermark position" },
    watermarkSize: { label: "Watermark size (%)" },
    watermarkOpacity: { label: "Opacity (%)" },
    watermarkX: { label: "X position (%)" },
    watermarkY: { label: "Y position (%)" },
    subtitles: { label: "Subtitle file", placeholder: "Choose an SRT, VTT, or ASS subtitle file..." },
    rotation: { label: "Rotation" },
    flipHorizontal: { label: "Horizontal flip", checkboxLabel: "Horizontal flip" },
    flipVertical: { label: "Vertical flip", checkboxLabel: "Vertical flip" },
    styleMode: { label: "Mode" },
    styleIntensity: { label: "Effect intensity" },
    brightnessAdjust: { label: "Brightness" },
    contrastAdjust: { label: "Contrast" },
    saturationAdjust: { label: "Saturation" },
    blackWhiteMode: { label: "Effect mode" },
    blackWhiteIntensity: { label: "Intensity" },
    blackWhiteContrast: { label: "Contrast" },
    blackWhiteBrightness: { label: "Brightness" },
    speed: { label: "Speed" },
    audioChannels: { label: "Audio channels" },
    audioChannelMode: { label: "Audio channels" },
    reverseAudioEnabled: { label: "Reverse audio", checkboxLabel: "Reverse audio" },
    fadeInDuration: { label: "Fade in" },
    fadeOutDuration: { label: "Fade out" },
    fadeDuration: { label: "Fade length (seconds)" },
    blurStrength: { label: "Blur strength" },
    sharpenAmount: { label: "Sharpening" }
  },
  operationFields: {
    rotate_video: {
      rotation: { label: "Options" }
    },
    add_watermark: {
      coverImage: { label: "Watermark file", placeholder: "Choose watermark image..." }
    },
    add_metadata: {
      coverImage: { label: "Cover file", placeholder: "Choose cover image" }
    },
    video_speed: {
      speed: { label: "Speed change" }
    },
    sharpness_image: {
      blurStrength: { label: "Blur" },
      sharpenAmount: { label: "Sharpen" }
    }
  },
  configValidation: {
    addMetadata: {
      removeAllConflict: "Remove all metadata cannot be combined with new metadata or a cover image."
    },
    videoToGif: {
      invalidFps: "Select a valid FPS value for the animation.",
      invalidResolution: "Select a valid animation resolution."
    },
    trimVideo: {
      invalidStartTime: "The Start time (HH:MM:SS) field must use the HH:MM:SS format.",
      invalidDuration: "The Duration (HH:MM:SS) field must use the HH:MM:SS format.",
      unknownFileName: "file",
      durationReadFailed: "Could not read the video duration.",
      startOutOfRange: "The start time is outside the video range. The video is {duration} long.",
      durationTooLong: "The selected duration is too long. The video is only {duration} long.",
      rangeEndsOutside: "The selected range ends outside the video duration. The video is {duration} long, and the selected range ends at {end}.",
      cannotStartMulti: "Cannot start trimming:\n- {problems}"
    },
    extractAudio: {
      invalidAction: "Select a valid audio action.",
      invalidFormat: "Select a valid audio format.",
      invalidBitrate: "Select a valid audio bitrate."
    },
    audioSettings: {
      noChanges: "No changes were selected.",
      missingDurationForFadeOut: "Could not read the audio duration required for fade out.",
      fadeOutTooLong: "Fade out must be shorter than the audio duration ({duration})."
    },
    audioSampleRate: {
      mp3Unsupported: "MP3 does not support 88.2 kHz or 96 kHz. For MP3, choose 44.1 kHz or 48 kHz.",
      opusUnsupported: "Opus does not support the selected sample rate. For Opus, choose 48 kHz, 24 kHz, 16 kHz, 12 kHz, or 8 kHz.",
      oggUnsupported: "OGG in this app does not support the selected sample rate. For OGG, choose at most 48 kHz.",
      genericUnsupported: "The selected sample rate is not supported for this audio format."
    }
  },
  options: {
    gifFpsPreset: {
      "8": "8 FPS - very light",
      "10": "10 FPS - light",
      "12": "12 FPS - standard",
      "15": "15 FPS - smoother",
      "24": "24 FPS - cinematic",
      "25": "25 FPS - PAL / social",
      "30": "30 FPS - smooth",
      "50": "50 FPS - very heavy",
      "60": "60 FPS - extremely heavy"
    },
    gifResolutionPreset: {
      "240p": "240p - very small file",
      "360p": "360p - light",
      "480p": "480p - standard",
      "720p": "720p - high quality",
      "1080p": "1080p - very heavy",
      original: "Original resolution - extremely heavy"
    },
    resolutionPreset: {
      "4k_landscape": "4K landscape",
      fullhd_landscape: "Full HD landscape",
      hd_landscape: "HD landscape",
      "4k_portrait": "4K portrait",
      fullhd_portrait: "Full HD portrait",
      hd_portrait: "HD portrait"
    },
    styleMode: {
      none: "No changes",
      grayscale: "Black and white",
      grayscale_contrast: "High-contrast black and white",
      sepia: "Sepia",
      vintage: "Vintage",
      stronger_colors: "Stronger colors",
      weaker_colors: "Weaker colors",
      brighter: "Brighter",
      darker: "Darker",
      higher_contrast: "Higher contrast",
      warmer: "Warmer image",
      cooler: "Cooler image",
      negative: "Negative"
    },
    blackWhiteMode: {
      classic: "Classic",
      bright: "Bright",
      contrast: "High contrast",
      dark: "Dark",
      soft: "Soft"
    },
    extractAudioFormat: {
      original: "Original audio"
    },
    extractAudioAction: {
      extract: "Extract audio",
      remove: "Remove audio"
    },
    imageResizePreset: {
      manual: "Manual"
    },
    watermarkPosition: {
      "top-left": "Top left corner",
      "top-right": "Top right corner",
      "bottom-left": "Bottom left corner",
      "bottom-right": "Bottom right corner",
      manual: "Manual with sliders"
    },
    rotation: {
      none: "None",
      cw: "90° right",
      ccw: "90° left",
      "180": "180°",
      mirror: "Mirror"
    },
    audioChannelMode: {
      keep: "Keep unchanged",
      mono: "Mono",
      stereo: "Stereo"
    },
    videoBitrate: {
      source: "Same as source file"
    },
    extractAudioBitrate: {
      source: "Same as source"
    }
  }
};
