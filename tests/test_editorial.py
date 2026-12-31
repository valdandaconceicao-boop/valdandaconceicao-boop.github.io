import unittest,re
from pathlib import Path
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
PAGES=[p for p in ROOT.glob('*.html') if not p.name.startswith('google')]
class Editorial(unittest.TestCase):
 def test_no_decorative_numbering(self):
  for p in PAGES:
   s=p.read_text();self.assertNotRegex(s,r'class="offer-number"|<p[^>]*class="eyebrow[^"]*"[^>]*>\s*\d{2}\s*/',p.name)
 def test_no_redundant_eyebrows(self):
  for p in PAGES:self.assertNotRegex(p.read_text(),r'<p[^>]*class="eyebrow(?:\s|")',p.name)
 def test_case_evidence(self):
  s=(ROOT/'index.html').read_text()
  self.assertIn('case-lead',s);self.assertIn('assets/provas/extração-siga.webp'.replace('extração','extracao'),s)
  self.assertIn('assets/provas/clembre-configuracoes.webp',s)
  for f in ['extracao-siga.webp','clembre-configuracoes.webp','cardapio-estudo.webp']:
   self.assertTrue((ROOT/'assets/provas'/f).is_file())
  self.assertNotIn('assets/clipes/clipador.jpg',s)
 def test_preserve_original(self):
  self.assertEqual(len(PAGES),13)
  raw=(ROOT/'index.html').read_text()
  self.assertEqual(len(re.findall(r'<article class="project(?:\s|")',raw)),8)
  for name in ['index.html','servicos.html','services.html','servicios.html']:
   s=(ROOT/name).read_text();self.assertEqual(len(re.findall(r'<video\b',s)),18)
  self.assertIn('https://www.linkedin.com/in/valdan-conceicao-franca/',raw)
if __name__=='__main__':unittest.main()
