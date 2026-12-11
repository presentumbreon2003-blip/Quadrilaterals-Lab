import re, sys, pathlib
root = pathlib.Path(__file__).parent
src = root/'src'
order = ['core','geom','diagram','content1','content2','content3','content4','questions','logic',
         'labs_core','labs1','labs2','views1','views2','views3','views4','views5','views6','views7','main']
js = []
for n in order:
    p = src/(n+'.js')
    if p.exists():
        js.append('/* ===== %s ===== */\n' % n + p.read_text())
head = (src/'head.html').read_text()
css = (src/'style.css').read_text()
body = head.replace('/*CSS*/', css)
out = body + '<script>\n' + '\n'.join(js).replace('</script>', '<\\/script>') + '\n</script>\n'
(root/'dist'/'index.html').write_text(out)
print('built', len(out), 'bytes; files:', [n for n in order if (src/(n+'.js')).exists()])
