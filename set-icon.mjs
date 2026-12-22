// Copyright (C) 2026 Maciel
// Maciel Watermark Studio — software livre sob a GNU GPL v3 ou posterior.
// Veja o arquivo LICENSE na raiz do projeto.
// Embute o ícone customizado e as informações de versão (pt-BR) no .exe do app.
import * as PELibrary from 'pe-library';
import * as ResEdit from 'resedit';
import * as fs from 'fs';

const exePath = process.argv[2];
const icoPath = process.argv[3];
if (!exePath || !icoPath) { console.error('uso: node set-icon.mjs <exe> <ico>'); process.exit(1); }

const exe = PELibrary.NtExecutable.from(fs.readFileSync(exePath));
const res = PELibrary.NtExecutableResource.from(exe);

const iconFile = ResEdit.Data.IconFile.from(fs.readFileSync(icoPath));
const groups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
console.log('grupos de ícone encontrados:', groups.map((g) => g.id));
for (const g of groups) {
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(
    res.entries, g.id, g.lang, iconFile.icons.map((item) => item.data));
}

const viList = ResEdit.Resource.VersionInfo.fromEntries(res.entries);
const vi = viList[0];
const LANG_PT_BR = 1046;
vi.setFileVersion(1, 1, 0, 0, LANG_PT_BR);
vi.setProductVersion(1, 1, 0, 0, LANG_PT_BR);
vi.setStringValues({ lang: LANG_PT_BR, codepage: 1200 }, {
  CompanyName: 'Maciel',
  FileDescription: 'Maciel Watermark Studio — marca d\'água em fotos e vídeos',
  FileVersion: '1.1.0',
  InternalName: 'Maciel Watermark Studio',
  LegalCopyright: 'Copyright © 2026 Maciel. Programa brasileiro.',
  OriginalFilename: 'Maciel Watermark Studio.exe',
  ProductName: 'Maciel Watermark Studio',
  ProductVersion: '1.1.0',
});
vi.outputToResourceEntries(res.entries);

res.outputResource(exe);
fs.writeFileSync(exePath, Buffer.from(exe.generate()));
console.log('ícone e versão embutidos em', exePath);
