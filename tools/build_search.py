"""Run with Python 3 and beautifulsoup4 after editing stories or features."""
from pathlib import Path
import json
from bs4 import BeautifulSoup

root = Path(__file__).resolve().parents[1]
pages = sorted((root / 'stories').glob('*.html'))
pages.append(root / 'method.html')
book = BeautifulSoup((root / 'book.html').read_text(), 'html.parser')
pages.extend(root / link['href'] for link in book.select('.paths a, .hearings a, .lab-shelf a, .atlas-entry, .forum-entry, .mind-links a'))
index = {}
for page in pages:
    main = BeautifulSoup(page.read_text(), 'html.parser').main
    for tag in main.select('svg,script,style,nav,.lab-shelf,.mind-links,section[hidden],textarea,button,.paths,.book-turn,.refs,footer'):
        tag.decompose()
    index[page.relative_to(root).as_posix()] = ' '.join(main.stripped_strings)
(root/'search-data.js').write_text('window.physicsText = '+json.dumps(index,ensure_ascii=False,indent=1)+';\n')
