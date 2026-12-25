"""Local Faster Whisper transcription; install faster-whisper separately."""
import argparse
import json

def transcribe(source, model, device="cpu"):
    from faster_whisper import WhisperModel
    engine = WhisperModel(model, device=device, compute_type="int8" if device=="cpu" else "float16", local_files_only=True)
    segments, info = engine.transcribe(source, language="tr", vad_filter=True)
    return {"language":info.language,"segments":[{"start":s.start,"end":s.end,"text":s.text.strip()} for s in segments]}

if __name__ == "__main__":
    p=argparse.ArgumentParser()
    p.add_argument("source")
    p.add_argument("model", help="Local model directory")
    p.add_argument("--device", choices=["cpu","cuda"], default="cpu")
    a=p.parse_args()
    print(json.dumps(transcribe(a.source,a.model,a.device),ensure_ascii=False))
