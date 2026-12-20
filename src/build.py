"""Build index.html (repo root) and the inlined artifact from src/template.html.
Run from anywhere:  python3 src/build.py
"""
import re, base64, os, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
tpl = (root/'src'/'template.html').read_text()
assets = root/'assets'
imgs = sorted(set(re.findall(r'\{\{IMG:([^}]+)\}\}', tpl)))
vids = sorted(set(re.findall(r'\{\{VID:([^}]+)\}\}', tpl)))
vtts = sorted(set(re.findall(r'\{\{VTT:([^}]+)\}\}', tpl)))
missing = [i for i in imgs+vids+vtts if not (assets/i).exists()]
assert not missing, f"missing assets: {missing}"
# deployable page at repo root (GitHub Pages serves from /)
dep = re.sub(r'\{\{IMG:([^}]+)\}\}', lambda m: 'assets/'+m.group(1), tpl)
dep = re.sub(r'\{\{VID:([^}]+)\}\}', lambda m: 'assets/'+m.group(1), dep)
dep = re.sub(r'\{\{VTT:([^}]+)\}\}', lambda m: 'assets/'+m.group(1), dep)
i = dep.index('<nav class="nav"')
html = ('<!DOCTYPE html>\n<html lang="en-IN">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
        + dep[:i] + '</head>\n<body>\n' + dep[i:] + '\n</body>\n</html>\n')
(root/'index.html').write_text(html)
# single-file preview with images inlined (for claude.ai artifact republish); not committed
out = root/'src'/'dist'; out.mkdir(exist_ok=True)
mime = lambda n: 'image/png' if n.endswith('.png') else 'image/webp' if n.endswith('.webp') else 'image/jpeg'
# the artifact keeps only the JPEG fallbacks (WebP <source>s and image preloads would double its size for nothing)
art_tpl = re.sub(r'<source type="image/webp"[^>]*>', '', tpl)
art_tpl = re.sub(r'<source media="[^"]*" type="image/webp"[^>]*>\n', '', art_tpl)
art_tpl = re.sub(r'<link rel="preload" as="image"[^>]*>\n', '', art_tpl)
art_tpl = re.sub(r', webp:"\{\{IMG:[^}]+\}\}"', '', art_tpl)
art = re.sub(r'\{\{IMG:([^}]+)\}\}', lambda m: 'data:'+mime(m.group(1))+';base64,'+base64.b64encode((assets/m.group(1)).read_bytes()).decode(), art_tpl)
art = re.sub(r'\{\{VTT:([^}]+)\}\}', lambda m: 'data:text/vtt;base64,'+base64.b64encode((assets/m.group(1)).read_bytes()).decode(), art)
vid_for_art = lambda n: (root/'src'/'walk-preview.mp4') if n=='walk.mp4' and (root/'src'/'walk-preview.mp4').exists() else assets/n   # the artifact gets a small preview encode so it stays under the size cap
art = re.sub(r'\{\{VID:([^}]+)\}\}', lambda m: 'data:video/mp4;base64,'+base64.b64encode(vid_for_art(m.group(1)).read_bytes()).decode(), art)
# fonts inlined too (the artifact host blocks relative/external assets), and relative preloads dropped
art = re.sub(r'url\("assets/fonts/([^"]+)"\)', lambda m: 'url("data:font/woff2;base64,'+base64.b64encode((assets/'fonts'/m.group(1)).read_bytes()).decode()+'")', art)
art = re.sub(r'<link rel="preload" href="assets/fonts/[^>]+>\n', '', art)
art = re.sub(r'<link rel="(icon|manifest)" href="(favicon\.ico|site\.webmanifest)"[^>]*>\n', '', art)   # root-relative files don't exist on the artifact host
(out/'halapeno-artifact.html').write_text(art)
print('index.html', os.path.getsize(root/'index.html')//1024, 'KB |', len(imgs), 'images', len(vids), 'videos |', 'artifact', os.path.getsize(out/'halapeno-artifact.html')//1024, 'KB')
