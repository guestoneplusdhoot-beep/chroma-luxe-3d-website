import json
import os
import subprocess
import sys
from pathlib import Path

def extract_video_to_webp_frames(video_path: str, out_dir: str, fps: int = 30, width: int = 1280, quality: int = 84):
    src = Path(video_path)
    dst = Path(out_dir)
    dst.mkdir(parents=True, exist_ok=True)
    # Remove old frames first
    for old in dst.glob("frame_*.webp"):
        old.unlink()

    cmd = [
        "ffmpeg", "-y", "-i", str(src),
        "-vf", f"fps={fps},scale={width}:-2:flags=lanczos",
        "-c:v", "libwebp",
        "-q:v", str(quality),
        "-preset", "picture",
        str(dst / "frame_%04d.webp")
    ]
    print("Running:", " ".join(cmd))
    subprocess.run(cmd, check=True)

    frames = sorted([f"/frames/{p.name}" for p in dst.glob("frame_*.webp")])
    manifest = {"fps": fps, "width": width, "count": len(frames), "frames": frames}
    (dst / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"DONE! Extracted {len(frames)} WebP frames -> {dst / 'manifest.json'}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract_frames.py <video_path> [fps=30] [width=1280]")
        sys.exit(1)
    vid = sys.argv[1]
    fps = int(sys.argv[2]) if len(sys.argv) > 2 else 30
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 1280
    extract_video_to_webp_frames(vid, r"D:\ChromaLuxe_3D_Site\public\frames", fps=fps, width=width)
