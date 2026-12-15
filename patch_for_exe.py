import re
p = 'app.py'
s = open(p, encoding='utf-8').read()
if 'BASE_DIR' not in s:
    s = s.replace("import hashlib\n", "import hashlib\nimport os\nimport sys\nimport threading\nimport webbrowser\n", 1)
    s = s.replace("app = Flask(__name__, static_folder='web', static_url_path='')",
                  "BASE_DIR = getattr(sys, '_MEIPASS', os.path.dirname(os.path.abspath(__file__)))\n"
                  "WEB_DIR = os.path.join(BASE_DIR, 'web')\n"
                  "app = Flask(__name__, static_folder=WEB_DIR, static_url_path='')", 1)
    s = s.replace("send_from_directory('web', 'index.html')", "send_from_directory(WEB_DIR, 'index.html')", 1)
    s = s.replace("    app.run(host='127.0.0.1', port=8080, debug=False)",
                  "    threading.Timer(1.5, lambda: webbrowser.open('http://localhost:8080')).start()\n"
                  "    app.run(host='127.0.0.1', port=8080, debug=False)", 1)
    open(p, 'w', encoding='utf-8').write(s)
    print('app.py patched for .exe')
else:
    print('app.py already patched')
