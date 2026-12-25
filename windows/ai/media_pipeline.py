"""Offline media post-processing. Requires FFmpeg on PATH."""
import argparse
import shutil
import subprocess
from pathlib import Path

def ffmpeg(*args):
    exe = shutil.which("ffmpeg")
    if not exe:
        raise RuntimeError("FFmpeg bulunamadı")
    subprocess.run([exe, "-nostdin", "-n", *map(str,args)], check=True)

def video(source, output, audio=None):
    args = ["-i", source]
    if audio:
        args += ["-i", audio, "-map", "0:v:0", "-map", "1:a:0", "-shortest"]
    args += ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-c:a", "aac", "-movflags", "+faststart", output]
    ffmpeg(*args)

def speech(source, output):
    ffmpeg("-i", source, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", output)

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("mode", choices=["video","speech"])
    p.add_argument("source", type=Path)
    p.add_argument("output", type=Path)
    p.add_argument("--audio", type=Path)
    a = p.parse_args()
    if a.mode == "video":
        video(a.source,a.output,a.audio)
    else:
        speech(a.source,a.output)
