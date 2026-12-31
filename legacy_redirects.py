"""Create small, static aliases for the previously published /Homepage routes."""
import html
import json
from urllib.parse import quote

def build_legacy(root, origin):
    legacy = root / 'Homepage'
    pages = [p for p in root.rglob('*.html') if not any(part in {'.git','Homepage'} for part in p.relative_to(root).parts)]
    for path in pages:
        relative = path.relative_to(root)
        dest = legacy / relative
        dest.parent.mkdir(parents=True, exist_ok=True)
        target = origin + quote(relative.as_posix(), safe='/')
        if relative.name == 'index.html':
            target = target[:-len('index.html')]
        escaped = html.escape(target, quote=True)
        js = json.dumps(target)
        dest.write_text(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Deep-Math Lab — Page moved</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="{escaped}"><script>location.replace({js}+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url={escaped}"></head><body><p>This page has moved. <a href="{escaped}">Continue to Deep-Math Lab.</a></p></body></html>\n', encoding='utf-8')
    print(f'Built {len(pages)} legacy HTML redirects.')
