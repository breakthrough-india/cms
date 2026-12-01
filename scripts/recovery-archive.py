"""Create and safely extract a bounded public recovery archive."""

import os
from pathlib import Path
import shutil
import sys
import tarfile

MAX_FILES = 20002
MAX_BYTES = 528 * 1048576
MAX_FILE = 100 * 1048576
EXTRA = {".editorial-build/public-artifact.json", ".editorial-build/inputs.lock.json"}


def allowed(name):
    parts = name.split("/")
    return (name in EXTRA or name.startswith("public/")) and all(
        part not in ("", ".", "..") and "\\" not in part and "\x00" not in part
        for part in parts
    )


def pack(root, archive):
    root = Path(root).resolve(strict=True)
    files = []
    for directory, dirs, names in os.walk(root / "public", followlinks=False):
        for name in dirs + names:
            if (Path(directory) / name).is_symlink():
                raise ValueError("Recovery archive contains a link")
        for name in names:
            file = Path(directory) / name
            relative = file.relative_to(root).as_posix()
            if not allowed(relative):
                raise ValueError("Unexpected recovery archive path")
            files.append((relative, file))
    for relative in EXTRA:
        file = root / relative
        if file.is_symlink() or not file.is_file():
            raise ValueError("Missing recovery verification file")
        files.append((relative, file))
    if not {"public/index.html", *EXTRA}.issubset({name for name, _ in files}):
        raise ValueError("Recovery archive is incomplete")
    if len(files) > MAX_FILES or sum(file.stat().st_size for _, file in files) > MAX_BYTES:
        raise ValueError("Recovery archive exceeds bounds")
    with tarfile.open(archive, "w:gz") as output:
        for name, file in sorted(files):
            size = file.stat().st_size
            if size > MAX_FILE:
                raise ValueError("Recovery file exceeds bounds")
            info = tarfile.TarInfo(name)
            info.size, info.mode, info.mtime = size, 0o644, 0
            with file.open("rb") as source:
                output.addfile(info, source)


def extract(archive, destination):
    destination = Path(destination).resolve()
    destination.mkdir(parents=True, exist_ok=False)
    seen = set()
    count = total = 0
    with tarfile.open(archive, "r:gz") as source:
        for member in source:
            name = member.name
            if not member.isfile() or not allowed(name) or (name.startswith(".editorial-build/") and name not in EXTRA):
                raise ValueError("Unsafe recovery archive member")
            key = name.casefold()
            if key in seen:
                raise ValueError("Duplicate recovery archive member")
            seen.add(key)
            count += 1
            total += member.size
            if count > MAX_FILES or member.size > MAX_FILE or total > MAX_BYTES:
                raise ValueError("Recovery archive exceeds bounds")
            target = destination.joinpath(*name.split("/"))
            target.parent.mkdir(parents=True, exist_ok=True)
            with source.extractfile(member) as data, target.open("xb") as output:
                if shutil.copyfileobj(data, output, length=1048576) is not None:
                    raise ValueError("Unexpected copy result")
            if target.stat().st_size != member.size:
                raise ValueError("Recovery archive size mismatch")
    if not {"public/index.html", *EXTRA}.issubset(seen):
        raise ValueError("Recovery archive is incomplete")


if __name__ == "__main__":
    try:
        if len(sys.argv) != 4 or sys.argv[1] not in ("pack", "extract"):
            raise ValueError("Use pack ROOT ARCHIVE or extract ARCHIVE NEW_DESTINATION")
        (pack if sys.argv[1] == "pack" else extract)(sys.argv[2], sys.argv[3])
        print("Recovery archive check passed")
    except (OSError, ValueError, tarfile.TarError) as error:
        print(f"Recovery archive failed: {error}", file=sys.stderr)
        sys.exit(1)
