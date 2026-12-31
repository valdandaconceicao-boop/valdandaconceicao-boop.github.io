import re, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class Motion(unittest.TestCase):
 def test_progressive_motion(self):
  s=(ROOT/'script.js').read_text()
  self.assertIn('observer.unobserve', s)
  self.assertIn('section-arrived', s)
  self.assertIn('prefers-reduced-motion', s)
  self.assertNotIn('2500);',s)
  css=(ROOT/'style.css').read_text()
  self.assertIn('@keyframes section-arrive', css)
  self.assertNotRegex(css,r'\.js \.reveal\s*\{\s*opacity:\s*0')
 def test_assets_and_portrait(self):
  css=(ROOT/'style.css').read_text()
  self.assertIn('minmax(0, .64fr) minmax(0, .36fr)',css)
  self.assertIn('backdrop-filter: blur(12px)',css)
  for p in ROOT.glob('*.html'):
   if not p.name.startswith('google'):
    self.assertIn('style.css?v=20261231-ritmo', p.read_text(),p.name)
    self.assertIn('script.js?v=20261231-ritmo', p.read_text(),p.name)
if __name__=='__main__':unittest.main()
