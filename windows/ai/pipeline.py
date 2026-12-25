"""Unified local AI production CLI; workflows must be installed and validated."""
import argparse
import json
import time
from pathlib import Path
from comfy_client import request
from media_pipeline import video, speech
from transcribe import transcribe

ROOT = Path(__file__).resolve().parent
CONFIG = json.loads((ROOT / "pipeline.json").read_text(encoding="utf-8"))

def generate(kind, workflow_dir, timeout=1800):
    path = Path(workflow_dir) / CONFIG["workflows"][kind]
    graph = json.loads(path.read_text(encoding="utf-8"))
    if not graph or not all(isinstance(n,dict) and "class_type" in n for n in graph.values()):
        raise ValueError("ComfyUI API-format workflow required")
    available = request("/object_info")
    missing = {n["class_type"] for n in graph.values()} - set(available)
    if missing:
        raise RuntimeError("Missing nodes: " + ", ".join(sorted(missing)))
    job = request("/prompt", {"prompt":graph})["prompt_id"]
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        result = request("/history/" + job).get(job)
        if result:
            if result.get("status",{}).get("status_str") != "success":
                raise RuntimeError(json.dumps(result.get("status",{})))
            return result.get("outputs",{})
        time.sleep(2)
    raise TimeoutError(job)

def voice(text, output, device="cpu"):
    import torchaudio
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    model = ChatterboxMultilingualTTS.from_pretrained(device=device)
    wav = model.generate(text, language_id="tr")
    torchaudio.save(str(output), wav.cpu(), model.sr)

def main():
    p=argparse.ArgumentParser()
    sub=p.add_subparsers(dest="command",required=True)
    g=sub.add_parser("generate")
    g.add_argument("kind",choices=list(CONFIG["workflows"]))
    g.add_argument("workflow_dir")
    v=sub.add_parser("voice")
    v.add_argument("text"); v.add_argument("output"); v.add_argument("--device",choices=["cpu","cuda"],default="cpu")
    t=sub.add_parser("transcribe")
    t.add_argument("source"); t.add_argument("model"); t.add_argument("--device",choices=["cpu","cuda"],default="cpu")
    m=sub.add_parser("video")
    m.add_argument("source"); m.add_argument("output"); m.add_argument("--audio")
    a=p.parse_args()
    if a.command=="generate": print(json.dumps(generate(a.kind,a.workflow_dir),ensure_ascii=False))
    elif a.command=="voice": voice(a.text,a.output,a.device)
    elif a.command=="transcribe": print(json.dumps(transcribe(a.source,a.model,a.device),ensure_ascii=False))
    elif a.command=="video": video(a.source,a.output,a.audio)
if __name__=="__main__": main()
