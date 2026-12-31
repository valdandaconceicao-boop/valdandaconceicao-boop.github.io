from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json,re,unittest,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
BASE='https://valdandaconceicao-boop.github.io/'
PAGES=[p for p in ROOT.glob('*.html') if not p.name.startswith('google')]
class Doc(HTMLParser):
 def __init__(self,p):
  super().__init__(); self.path=p; self.raw=p.read_text(); self.tags=[]; self.feed(self.raw)
 def handle_starttag(self,tag,attrs): self.tags.append((tag,dict(attrs)))
 def select(self,tag,**attrs): return [a for t,a in self.tags if t==tag and all(a.get(k)==v for k,v in attrs.items())]
 def ids(self): return {a['id'] for _,a in self.tags if 'id' in a}
class Portfolio(unittest.TestCase):
 def test_seo(self):
  for p in PAGES:
   with self.subTest(page=p.name):
    d=Doc(p)
    self.assertEqual(len(d.select('h1')),1)
    title=re.search(r'<title>(.*?)</title>',d.raw,re.S)[1]
    self.assertLessEqual(len(title),60)
    self.assertLessEqual(len(d.select('meta',name='description')[0]['content']),155)
    self.assertEqual(d.select('link',rel='canonical')[0]['href'], BASE+('' if p.name=='index.html' else p.name))
    for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>',d.raw,re.S): json.loads(s)
 def test_proof(self):
  d=Doc(ROOT/'index.html')
  self.assertEqual(len([a for t,a in d.tags if t=='article' and 'case-feature' in a.get('class','').split()]),3)
  self.assertEqual(len([a for t,a in d.tags if t=='article' and 'project' in a.get('class','').split()]),8)
  for name in ['index.html','servicos.html','services.html','servicios.html']:
   d=Doc(ROOT/name)
   self.assertEqual(len(d.select('video')),18)
   for a in d.select('video'): self.assertNotIn('autoplay',a);self.assertEqual(a.get('preload'),'none')
 def test_local_links_and_sitemap(self):
  for p in PAGES:
   d=Doc(p)
   for tag,a in d.tags:
    for attr in ('href','src','poster','data-src','data-poster'):
     u=a.get(attr,'')
     if not u or u.startswith(('http:','https:','mailto:','tel:','data:','//')): continue
     q=urlsplit(u); target=(ROOT/q.path) if q.path else p
     with self.subTest(page=p.name,attribute=attr,url=u):
      self.assertTrue(target.exists(),str(target))
      if target.suffix=='.html' and q.fragment: self.assertIn(q.fragment,Doc(target).ids())
  ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
  locs=[el.text for el in ET.parse(ROOT/'sitemap.xml').findall('.//s:loc',ns)]
  self.assertEqual(set(locs),{BASE+('' if p.name=='index.html' else p.name) for p in PAGES})
 def test_conversion(self):
  for p in PAGES:
   d=Doc(p)
   self.assertTrue(any(a.get('href','').startswith('https://wa.me/5511987301655') for a in d.select('a')),p.name)
  d=Doc(ROOT/'index.html')
  self.assertIn('data-static-list',d.raw)
  self.assertTrue(any(a.get('href')=='#projetos' for a in d.select('a')))
  self.assertIn('Orçamento gratuito',d.raw)
if __name__=='__main__':unittest.main()
