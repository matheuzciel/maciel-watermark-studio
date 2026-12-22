// Copyright (C) 2026 Maciel
// Maciel Watermark Studio — software livre sob a GNU GPL v3 ou posterior.
// Veja o arquivo LICENSE na raiz do projeto.
// Prepara a pasta gerada pelo electron-packager para virar instalador/portable:
// copia Termos de Serviço + ícone, enxuga os idiomas do Chromium e embute
// ícone/versão no executável (set-icon.mjs).
// Uso: node scripts/prepare-dist.mjs <x64|x86>
import * as fs from 'fs';
import * as path from 'path';
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const arch = process.argv[2];
const distName = { x64: 'Maciel Watermark Studio-win32-x64', x86: 'Maciel Watermark Studio-win32-ia32' }[arch];
if (!distName) { console.error('uso: node scripts/prepare-dist.mjs <x64|x86>'); process.exit(1); }

const dist = path.join(root, 'dist', distName);
if (!fs.existsSync(dist)) { console.error('pasta não encontrada:', dist); process.exit(1); }

fs.copyFileSync(path.join(root, 'TERMOS-DE-SERVICO.txt'), path.join(dist, 'TERMOS-DE-SERVICO.txt'));
// Licença GPL do projeto. Vai como LICENSE.txt para não sobrescrever o
// arquivo LICENSE do Electron (MIT) que já acompanha o executável.
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(dist, 'LICENSE.txt'));
fs.copyFileSync(path.join(root, 'icon.ico'), path.join(dist, 'icon.ico'));

// Mantém só os idiomas da interface (pt-BR/en-US) para reduzir o tamanho.
const locales = path.join(dist, 'locales');
if (fs.existsSync(locales)) {
  for (const f of fs.readdirSync(locales)) {
    if (f !== 'en-US.pak' && f !== 'pt-BR.pak') fs.rmSync(path.join(locales, f));
  }
}

const exe = path.join(dist, 'Maciel Watermark Studio.exe');
const r = spawnSync(process.execPath, [path.join(root, 'set-icon.mjs'), exe, path.join(root, 'icon.ico')], { stdio: 'inherit' });
process.exit(r.status ?? 1);
