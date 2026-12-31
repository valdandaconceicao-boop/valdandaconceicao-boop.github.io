import re,unittest
from pathlib import Path
R=Path(__file__).resolve().parents[1]
class Alignment(unittest.TestCase):
 def test_case_order(self):
  s=(R/'index.html').read_text()
  featured=re.search(r'<div class="projects project-featured" data-static-list>(.*?)<details class="more-projects">',s,re.S)[1]
  self.assertEqual(re.findall(r'<h3>(.*?)</h3>',featured),['C-Lembre','EducaPlay','Extrator SIGA'])
  secondary=s.split('<details class="more-projects">',1)[1].split('</details>',1)[0]
  self.assertIn('Clipador ao Vivo',secondary);self.assertEqual(len(re.findall(r'<article class="project(?:\s|")',secondary)),5)
 def test_institutional(self):
  s=(R/'index.html').read_text()
  self.assertIn('Criação de sites e automações para pequenos negócios',s)
  self.assertNotRegex(s,r'(?i)\b(crio sites|atendo na|meu trabalho|diretamente comigo|como aplico)\b')
  for p in ['criacao-de-sites.html','cardapio-online.html','automacao-planilhas.html','aplicativo-android.html','cortes-de-video.html']:
   self.assertNotIn('Também atendo por e-mail',(R/p).read_text())
 def test_uniform_offer_rows(self):
  s=(R/'index.html').read_text()
  rows=re.findall(r'<article class="offer-row">(.*?)</article>',s,re.S)
  self.assertEqual(len(rows),5)
  for row in rows:self.assertRegex(row,r'<div class="offer-copy">.*?<p class="offer-delivery">.*?</p></div>\s*<a class="offer-link"')
 def test_images(self):
  for n in ['clembre-alarmes.webp','educaplay-jogo.webp','educaplay-feedback.webp']:
   self.assertTrue((R/'assets/provas'/n).is_file())
if __name__=='__main__':unittest.main()
