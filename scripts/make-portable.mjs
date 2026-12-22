// Copyright (C) 2026 Maciel
// Maciel Watermark Studio — software livre sob a GNU GPL v3 ou posterior.
// Veja o arquivo LICENSE na raiz do projeto.
// Monta o pacote portable (sem instalação) a partir de dist/:
// copia o programa para release/<pasta-raiz>/, adiciona LEIAME.txt e compacta em .zip.
// Uso: node scripts/make-portable.mjs <x64|x86>   (rode package:<arch> antes)
import * as fs from 'fs';
import * as path from 'path';
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const arch = process.argv[2];
const conf = {
  x64: { dist: 'Maciel Watermark Studio-win32-x64', bits: '64 bits' },
  x86: { dist: 'Maciel Watermark Studio-win32-ia32', bits: '32 bits' },
}[arch];
if (!conf) { console.error('uso: node scripts/make-portable.mjs <x64|x86>'); process.exit(1); }

const version = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
const src = path.join(root, 'dist', conf.dist);
if (!fs.existsSync(src)) { console.error('pasta não encontrada:', src, '\nrode antes: npm run package:' + arch); process.exit(1); }

const folder = `MacielWatermarkStudio-Portable-${version}-${arch}`;
const releaseDir = path.join(root, 'release');
const dest = path.join(releaseDir, folder);
fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(releaseDir, { recursive: true });
fs.cpSync(src, dest, { recursive: true });

const leiame = `Maciel Watermark Studio ${version} — Versão Portable (${conf.bits})
Programa brasileiro 🇧🇷, desenvolvido por Maciel.

COMO USAR
1. Extraia este .zip para uma pasta qualquer (ou para um pendrive).
2. Abra o arquivo "Maciel Watermark Studio.exe".
3. Pronto: nada é instalado no computador. Para remover, basta apagar a pasta.

Você pode rodar direto do pendrive, em qualquer PC com Windows ${conf.bits},
sem precisar instalar. Mantenha todos os arquivos desta pasta juntos —
o programa precisa deles para funcionar.

AVISO DO WINDOWS (SmartScreen)
Como o programa ainda não tem assinatura digital, o Windows pode mostrar
o aviso "editor desconhecido" na primeira abertura. Clique em
"Mais informações" e depois em "Executar assim mesmo".

PRIVACIDADE
O processamento é 100% local: suas fotos e vídeos são processados no
seu próprio computador e nunca são enviados para a internet.

LICENÇA E TERMOS DE USO
O Maciel Watermark Studio é software livre, licenciado sob a GNU GPL
versão 3 ou posterior: você pode usar, estudar, modificar e
redistribuir o programa conforme essa licença (arquivo LICENSE.txt,
nesta mesma pasta). Ao usar o programa, você também concorda com os
Termos de Serviço no arquivo TERMOS-DE-SERVICO.txt.

CONTATO
Discord: m4thuza.tv ou m4thusa
E-mail: matheuzciel@hotmail.com

© 2026 Maciel — Software livre sob a GNU GPL-3.0-or-later.
`;
fs.writeFileSync(path.join(dest, 'LEIAME.txt'), leiame);

const zipPath = path.join(releaseDir, folder + '.zip');
fs.rmSync(zipPath, { force: true });
let r;
if (process.platform === 'win32') {
  r = spawnSync('powershell', ['-NoProfile', '-Command',
    `Compress-Archive -Path '${dest}' -DestinationPath '${zipPath}'`], { stdio: 'inherit' });
} else {
  r = spawnSync('zip', ['-r', '-q', '-9', zipPath, folder], { cwd: releaseDir, stdio: 'inherit' });
}
if (r.status !== 0) { console.error('falha ao compactar'); process.exit(r.status ?? 1); }
console.log('portable criado:', zipPath);
