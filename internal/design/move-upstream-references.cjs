const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const source = path.join(root, 'public/assets/aistudio');
const target = path.join(root, 'internal/design/references/upstream');
const files = [
  'Cartel_vivo__cafe__y_gratitud_153187a5.png',
  'Gratitud_Coffee__atlas_de_si_mbolos_12fa5a08.png',
  'Gratitud_Coffee__cafe___luz_y_sombra_a9b7d1c8.png',
  'Ritual_abierto_en_Gratitud_Coffee_d455558c.png',
];
fs.mkdirSync(target, { recursive: true });
const hashes = {};
for (const file of files) {
  const from = path.join(source, file);
  const to = path.join(target, file);
  if (!fs.existsSync(to)) fs.renameSync(from, to);
  else fs.unlinkSync(from);
  hashes[`internal/design/references/upstream/${file}`] = crypto.createHash('sha256').update(fs.readFileSync(to)).digest('hex');
}
fs.writeFileSync(
  path.join(root, 'internal/design/upstream-reference-manifest.json'),
  JSON.stringify({ note: 'Complete generated compositions stay internal. They guide style only, not packaging or venue truth.', hashes }, null, 2) + '\n'
);
console.log(JSON.stringify({ moved: files.length, target }));
