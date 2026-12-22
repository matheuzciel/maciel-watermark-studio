# Avisos de terceiros (Third-Party Notices)

O Maciel Watermark Studio inclui componentes de código aberto de terceiros,
listados abaixo com suas respectivas licenças. O código do próprio
Maciel Watermark Studio é licenciado sob a GNU GPL v3 ou posterior
(arquivo `LICENSE` na raiz do repositório; `LICENSE.txt` nos binários). Esses componentes continuam
sendo propriedade de seus autores e são distribuídos sob as licenças indicadas.

## Incluídos no programa distribuído

### Electron — MIT

Base da versão desktop (janela, menus e empacotamento para Windows).
Versão utilizada: 33.4.11.
Copyright (c) Electron contributors; Copyright (c) 2013–2020 GitHub Inc.
Licença MIT — o texto completo acompanha os binários no arquivo `LICENSE`,
ao lado do executável (não confundir com o `LICENSE.txt`, que é a GPLv3
do próprio Maciel Watermark Studio). Projeto: https://www.electronjs.org/

### Chromium e demais componentes do Electron — licenças variadas (BSD e outras)

O Electron embute o Chromium e outras bibliotecas. Os avisos e licenças
completos acompanham os binários no arquivo `LICENSES.chromium.html`,
ao lado do executável.

### Mediabunny — MPL-2.0

Biblioteca de codecs usada na conversão de vídeo quadro a quadro
(junto ao WebCodecs do Chromium). O arquivo minificado da biblioteca está
embutido em `app/index.html`, com o cabeçalho de copyright/licença original
preservado no próprio código:

> Copyright (c) 2026-present, Vanilagy and contributors
>
> This Source Code Form is subject to the terms of the Mozilla Public
> License, v. 2.0. If a copy of the MPL was not distributed with this
> file, You can obtain one at https://mozilla.org/MPL/2.0/.

Projeto: https://github.com/Vanilagy/mediabunny

### Fontes Archivo e IBM Plex Mono — SIL Open Font License 1.1

Fontes da interface, carregadas do Google Fonts quando há conexão com a
internet (sem conexão, o programa usa fontes do sistema).

## Usados apenas na compilação (não vão no programa)

- **@electron/packager** (BSD-2-Clause) — empacotamento do app
- **resedit** (MIT) e **pe-library** (MIT) — ícone e informações de versão no executável
- **NSIS** (zlib/libpng) — geração dos instaladores
- **Pillow** (HPND) — geração do ícone (`make_icon.py`)
