/*
 * 3DAV file reader
 * Reads the v1 container written by 3DAV Studio.
 *
 * Container layout:
 *   0..3   ASCII magic: "3DAV"
 *   4..7   metadata byte length (unsigned 32-bit little-endian)
 *   8..N   UTF-8 JSON metadata
 *   N..end encoded audio bytes
 *
 * This file only parses and validates the container. It does not upload,
 * execute, or otherwise run content from a .3dav file.
 */
(function (global) {
  "use strict";

  const HEADER_BYTES = 8;
  const MAGIC = "3DAV";
  const MAX_METADATA_BYTES = 1024 * 1024;

  async function read(file) {
    if (!(file instanceof Blob)) {
      throw new TypeError("Choose a valid .3dav file.");
    }

    if (file.size < HEADER_BYTES + 2) {
      throw new Error("This .3dav file is too small or incomplete.");
    }

    const bytes = await file.arrayBuffer();
    const view = new DataView(bytes);

    let magic = "";
    for (let i = 0; i < 4; i += 1) {
      magic += String.fromCharCode(view.getUint8(i));
    }
    if (magic !== MAGIC) {
      throw new Error("This file does not have a valid 3DAV header.");
    }

    const metadataLength = view.getUint32(4, true);
    if (
      metadataLength === 0 ||
      metadataLength > MAX_METADATA_BYTES ||
      HEADER_BYTES + metadataLength >= bytes.byteLength
    ) {
      throw new Error("The .3dav metadata length is invalid.");
    }

    let metadata;
    try {
      const metadataBytes = new Uint8Array(bytes, HEADER_BYTES, metadataLength);
      metadata = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(metadataBytes));
    } catch {
      throw new Error("The .3dav metadata is damaged or is not valid JSON.");
    }

    if (
      !metadata ||
      typeof metadata !== "object" ||
      metadata.format !== "3DAV" ||
      metadata.version !== 1
    ) {
      throw new Error("This .3dav version is not supported.");
    }

    const audioStart = HEADER_BYTES + metadataLength;
    const audioBytes = bytes.slice(audioStart);
    const mime = typeof metadata.mime === "string" && metadata.mime.includes("/")
      ? metadata.mime
      : "application/octet-stream";

    return {
      metadata,
      audioBlob: new Blob([audioBytes], { type: mime })
    };
  }

  global.DAVLoader = Object.freeze({ read });
})(window);
