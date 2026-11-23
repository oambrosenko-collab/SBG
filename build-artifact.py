# Збирає artifact.html (сторінка для Claude Artifacts) з index.html:
# каркас <!doctype>/<html>/<head>/<body> додає сам сервіс, тому беремо лише вміст.
import re, pathlib
src = pathlib.Path('index.html').read_text(encoding='utf-8')
def cut(name):
    m = re.search(r'<!-- ARTIFACT-%s-START -->(.*?)<!-- ARTIFACT-%s-END -->' % (name, name), src, re.S)
    return m.group(1).strip()
out = cut('HEAD') + '\n\n' + cut('BODY') + '\n'
pathlib.Path('artifact.html').write_text(out, encoding='utf-8')
print('artifact.html', len(out), 'bytes')
