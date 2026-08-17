"""
UrbanHeatAI Full-Stack Runner
Launches both the FastAPI ML Backend (port 8000) and the TanStack Start / React Frontend (port 5173).
"""

import subprocess
import sys
import os
import time

def main():
    root_dir = os.path.dirname(os.path.abspath(__file__))
    frontend_dir = os.path.join(root_dir, "cool-city-lab")

    print("=" * 65)
    print("🔥 Starting UrbanHeatAI - Chennai Urban Heat Island Platform 🔥")
    print("=" * 65)
    
    print("\n1. Starting FastAPI ML Backend on http://127.0.0.1:8000...")
    backend_proc = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "api.main:app", "--host", "127.0.0.1", "--port", "8000", "--reload"],
        cwd=root_dir
    )

    time.sleep(2)

    print("\n2. Starting Frontend Web Application in cool-city-lab...")
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    frontend_proc = subprocess.Popen(
        [npm_cmd, "run", "dev"],
        cwd=frontend_dir
    )

    print("\n" + "=" * 65)
    print("🚀 Both services are running!")
    print("📡 FastAPI Backend  : http://127.0.0.1:8000 (Docs: http://127.0.0.1:8000/docs)")
    print("💻 React Frontend    : http://localhost:5173 (or port assigned by Vite)")
    print("=" * 65 + "\n")
    print("Press Ctrl+C to terminate both servers.")

    try:
        backend_proc.wait()
        frontend_proc.wait()
    except KeyboardInterrupt:
        print("\nStopping services...")
        backend_proc.terminate()
        frontend_proc.terminate()
        print("Done.")

if __name__ == "__main__":
    main()
