"""Local ComfyUI API client. Supply an installed, validated API-format workflow."""
import json
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:8188"
def request(path, payload=None):
    data = None if payload is None else json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(BASE + path, data=data, headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)
def status():
    return request("/system_stats")
def submit(workflow_path):
    workflow = json.loads(Path(workflow_path).read_text(encoding="utf-8"))
    if not isinstance(workflow, dict) or not workflow:
        raise ValueError("API workflow required")
    return request("/prompt", {"prompt": workflow})
if __name__ == "__main__":
    import argparse
    p = argparse.ArgumentParser()
    p.add_argument("workflow", nargs="?")
    a = p.parse_args()
    print(json.dumps(submit(a.workflow) if a.workflow else status(), ensure_ascii=False))
