"""Writes the new version (given by semantic-release) into the VERSION file."""

import sys
from pathlib import Path

new_version = sys.argv[1]
Path("VERSION").write_text(new_version + "\n")
print(f"VERSION updated to {new_version}")
