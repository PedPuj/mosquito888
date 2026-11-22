#!/usr/bin/env python3
"""Remove location and camera data (EXIF, XMP, IPTC, comments) from JPEG photos.

Usage:  python3 -I tools/strip_photo_metadata.py site/images
        python3 -I tools/strip_photo_metadata.py photo1.jpg photo2.jpg

Files are rewritten in place. Colour profiles (ICC) are kept.
Photos whose EXIF says "rotate me" are skipped with a warning, because
removing EXIF would show them sideways. Rotate those first, for example:
    sips -r 90 photo.jpg      (then run this script again)
"""
import os
import struct
import sys

DROP = {0xE1, 0xED, 0xFE}  # APP1 = EXIF/XMP (GPS lives here), APP13 = IPTC, COM = comment


def orientation(exif):
    """Return the EXIF orientation value (1 = upright), or 1 if not found."""
    if not exif.startswith(b"Exif\x00\x00"):
        return 1
    t = exif[6:]
    if len(t) < 8:
        return 1
    end = "<" if t[:2] == b"II" else ">"
    try:
        ifd = struct.unpack(end + "I", t[4:8])[0]
        count = struct.unpack(end + "H", t[ifd:ifd + 2])[0]
        for i in range(count):
            e = t[ifd + 2 + i * 12: ifd + 14 + i * 12]
            if struct.unpack(end + "H", e[:2])[0] == 0x0112:
                return struct.unpack(end + "H", e[8:10])[0]
    except struct.error:
        pass
    return 1


def strip(path):
    data = open(path, "rb").read()
    if data[:2] != b"\xff\xd8":
        return "skipped (not a JPEG)"
    out, i, removed = bytearray(b"\xff\xd8"), 2, []
    while i < len(data):
        if data[i] != 0xFF:
            return "skipped (unexpected file structure)"
        marker = data[i + 1]
        if marker == 0xDA:  # start of image data: copy the rest unchanged
            out += data[i:]
            break
        if marker in (0x01,) or 0xD0 <= marker <= 0xD7:
            out += data[i:i + 2]
            i += 2
            continue
        length = struct.unpack(">H", data[i + 2:i + 4])[0]
        seg = data[i:i + 2 + length]
        if marker in DROP:
            if marker == 0xE1 and orientation(seg[4:]) != 1:
                return "SKIPPED: needs rotating first (see top of this script)"
            removed.append({0xE1: "EXIF/XMP", 0xED: "IPTC", 0xFE: "comment"}[marker])
        else:
            out += seg
        i += 2 + length
    if not removed:
        return "clean"
    open(path, "wb").write(bytes(out))
    return "removed " + ", ".join(sorted(set(removed)))


def main(args):
    files = []
    for a in args or ["site/images"]:
        if os.path.isdir(a):
            files += [os.path.join(a, f) for f in sorted(os.listdir(a)) if f.lower().endswith((".jpg", ".jpeg"))]
        else:
            files.append(a)
    for f in files:
        print(f"{f}: {strip(f)}")


if __name__ == "__main__":
    main(sys.argv[1:])
