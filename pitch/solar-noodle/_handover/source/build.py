"""Rebuild the live pitch/solar-noodle/index.html from tpl.html. Run: python3 build.py (no installs needed)."""
import base64, re, pathlib
here = pathlib.Path(__file__).parent
b = lambda p: base64.b64encode((here / p).read_bytes()).decode()
t = (here / 'tpl.html').read_text(encoding='utf-8')
t = t.replace('{{GAB}}', b('fonts/gabarito-latin-wght-normal.woff2')).replace('{{HAN}}', b('fonts/han.woff2')).replace('{{LOGO}}', (here / 'logo.path').read_text())
t = re.sub(r'\{\{(\w+)\}\}', lambda m: 'data:image/webp;base64,' + b(f'web/{m[1]}.webp'), t)
(here.parent.parent / 'index.html').write_text(t, encoding='utf-8')
print('Built pitch/solar-noodle/index.html', len(t) // 1024, 'KB')
