# -*- coding: utf-8 -*-
"""把课件 HTML 转成 PDF（用 Chrome / Edge 的无头模式打印）。

用法：
    python tools/html2pdf.py 03-vue/day35/index.html
    python tools/html2pdf.py 03-vue/day33/index.html 03-vue/day34/index.html
不传参数时：自动找 01-html-css / 02-javascript / 03-vue 下面所有 index.html。

输出：跟 html 同目录、同名的 .pdf（index.html → index.pdf）
"""
import os
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CANDIDATES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
]


def find_browser() -> str:
    for p in CANDIDATES:
        if os.path.exists(p):
            return p
    raise SystemExit("找不到 Chrome 或 Edge，没法打印 PDF。")


def default_targets():
    out = []
    for d in ("01-html-css", "02-javascript", "03-vue"):
        base = REPO / d
        if base.exists():
            out += sorted(base.glob("**/index.html"))
            out += sorted(base.glob("**/day*/index.html"))
    return out


def to_pdf(html: Path, browser: str) -> Path:
    html = html.resolve()
    pdf = html.with_suffix(".pdf")
    url = "file:///" + html.as_posix()
    cmd = [browser, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
           f"--print-to-pdf={pdf}", url]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if not pdf.exists():
        raise SystemExit(f"转换失败: {html}\n{r.stderr[-400:]}")
    return pdf


def main():
    args = sys.argv[1:]
    targets = [Path(a) for a in args] if args else default_targets()
    if not targets:
        raise SystemExit("没有找到要转换的 html。")
    browser = find_browser()
    for t in targets:
        if not t.exists():
            print("跳过（不存在）:", t)
            continue
        pdf = to_pdf(t, browser)
        kb = pdf.stat().st_size / 1024
        print(f"✓ {pdf.relative_to(REPO)}  ({kb:.0f} KB)")


if __name__ == "__main__":
    main()
