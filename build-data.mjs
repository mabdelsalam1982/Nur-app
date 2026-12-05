import fs from 'fs';
const mod = await import(process.argv[2]);
const L = mod.HafsLists || Object.values(mod).find(v=>v&&v.PageList);
const q = JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const out = {
  s: q.map(s=>[s.name, s.type==='meccan'?1:0, s.verses.map(v=>v.text), s.transliteration]),
  pages: L.PageList.slice(1),   // start abs ayah (1-based) for pages 1..604 (+end sentinel?)
  juz: L.JuzList.slice(1),
  hizbq: L.HizbQuarterList.slice(1)
};
fs.writeFileSync(process.argv[4], JSON.stringify(out));
console.log(out.pages.length, out.pages.slice(0,3), out.pages.slice(-3), out.juz.length, out.juz.slice(-3), out.hizbq.length);
