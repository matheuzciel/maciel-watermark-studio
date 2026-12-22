# Maciel Watermark Studio 🇧🇷

[![Licença: GPL v3](https://img.shields.io/badge/Licen%C3%A7a-GPL%20v3-blue.svg)](LICENSE)

**Programa brasileiro para aplicar marca d'água em fotos e vídeos — individualmente ou em lote — com processamento 100% local: seus arquivos nunca saem do seu computador.**

> **English summary:** Maciel Watermark Studio is a Brazilian Windows app for applying watermarks (text or logo) to photos and videos, one by one or in batches. Video conversion is frame-accurate (Mediabunny + WebCodecs) with quality presets (up to original resolution, 720p, 480p) and GPU/CPU acceleration options. Everything is processed locally — no uploads, no account. Available as installer or portable, for 64-bit and 32-bit Windows. Interface in Portuguese, English and Spanish. Free and open-source software under the GNU GPL v3 or later.

![Ícone do Maciel Watermark Studio](icon.png)

## Recursos

- **Fotos e vídeos**, um de cada vez ou **em lote** (a mesma marca em vários arquivos de uma vez)
- Marca em **texto ou logo**, com opção de **fundo transparente** para a logo
- **Zoom da logo até 200%** e posicionamento **arrastando direto na prévia**
- Distribuição **única ou em ladrilho** (marca repetida, reta ou diagonal)
- **Presets** de marcas favoritas, com exportar/importar como backup
- Conversão de vídeo **quadro a quadro nos tempos originais** (sem câmera lenta nem engasgos), usando a biblioteca de codecs Mediabunny + WebCodecs
- Qualidades de vídeo: **Qualidade máxima**, **Equilibrada** (até 1080p), **Velocidade** (até 720p/30 fps) e **480p** (até 854×480/30 fps)
- **Aceleração por GPU**, automática ou por processador (CPU)
- Saída em **MP4/H.264 com áudio AAC** (com alternativas automáticas quando o arquivo/navegador não suporta)
- Salvamento com a janela nativa **"Salvar como"** do Windows; lote sai em um único **.zip**
- Interface em **Português, English e Español**
- Temas **Clara, Tradicional e Midnight**, com cor principal em azul pastel profissional

## Como baixar

Na página de **[Releases](../../releases)** deste repositório, escolha a versão para o seu Windows:

| Arquivo | Para quem |
|---|---|
| `MacielWatermarkStudio-Setup-1.1.0.exe` | Instalador para Windows **64 bits** (recomendado para a maioria dos PCs) |
| `MacielWatermarkStudio-Setup-1.1.0-x86.exe` | Instalador para Windows **32 bits** |
| `MacielWatermarkStudio-Portable-1.1.0-x64.zip` | **Portable 64 bits** — sem instalação, roda direto da pasta ou do pendrive |
| `MacielWatermarkStudio-Portable-1.1.0-x86.zip` | **Portable 32 bits** — sem instalação, roda direto da pasta ou do pendrive |

- O instalador é **por usuário** (não pede senha de administrador), cria atalhos na Área de Trabalho e no Menu Iniciar e inclui desinstalador.
- Na versão portable, basta extrair o .zip e abrir `Maciel Watermark Studio.exe`. Para remover, apague a pasta.
- Como o programa ainda **não tem assinatura digital**, o Windows SmartScreen pode mostrar o aviso "editor desconhecido" na primeira abertura: clique em **"Mais informações" → "Executar assim mesmo"**.

> Não sabe se o seu Windows é 32 ou 64 bits? Em **Configurações → Sistema → Sobre**, veja "Tipo de sistema". Na dúvida, a versão 32 bits roda nos dois, mas a 64 bits aproveita melhor PCs modernos e vídeos grandes.

## Privacidade

O processamento é **100% local**: fotos e vídeos são processados no seu próprio computador e **nunca são enviados para a internet**. O programa não exige conta nem conexão para funcionar. (A interface pode carregar as fontes Archivo e IBM Plex Mono do Google Fonts quando há internet; sem internet, usa fontes do sistema.)

## Como compilar do código-fonte

Pré-requisitos: [Node.js](https://nodejs.org/) (LTS) e, para gerar os instaladores, [NSIS](https://nsis.sourceforge.io/) (`makensis` no PATH).

```bash
npm install

# Empacotar o programa (gera dist/)
npm run package:x64     # Windows 64 bits
npm run package:x86     # Windows 32 bits

# Gerar o instalador (requer NSIS)
npm run installer:x64
npm run installer:x86

# Gerar o pacote portable em release/
npm run portable:x64
npm run portable:x86

# Ou tudo de uma vez, por arquitetura
npm run build:x64
npm run build:x86
```

Estrutura do projeto:

```
app/                  Código do programa (Electron + interface em index.html)
scripts/              Preparação do dist/ e geração dos pacotes portable
installer.nsi         Instalador NSIS (64 bits)
installer-x86.nsi     Instalador NSIS (32 bits)
set-icon.mjs          Embute ícone e informações de versão no executável
make_icon.py          Gera o ícone (Python + Pillow)
icon.ico / icon.png   Ícone do programa
TERMOS-DE-SERVICO.txt Termos de Serviço do programa
LICENSE               Licença GNU GPL v3 (texto completo)
```

## Componentes de terceiros

Este programa usa componentes de código aberto de terceiros, com suas respectivas licenças — detalhes em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md):

- **Electron** (MIT) — base da versão desktop
- **Mediabunny** (MPL-2.0) — biblioteca de codecs de vídeo, embutida na interface
- **Chromium** e demais componentes do Electron — avisos incluídos nos binários (`LICENSES.chromium.html`)

## Contato

- Discord: **m4thuza.tv** ou **m4thusa**
- E-mail: **matheuzciel@hotmail.com**

## Licença

Copyright © 2026 Maciel.

O Maciel Watermark Studio é **software livre**: você pode usar, estudar, modificar e redistribuir este programa sob os termos da **GNU General Public License, versão 3 ou (a seu critério) qualquer versão posterior** — texto completo no arquivo [LICENSE](LICENSE). Versões modificadas que você distribuir também devem ser licenciadas sob a GPL, com o código-fonte disponível.

Este programa é distribuído na esperança de ser útil, mas **sem nenhuma garantia**. O uso do programa também é regido pelos [Termos de Serviço](TERMOS-DE-SERVICO.txt); em caso de conflito entre os Termos e a GPL quanto ao código, prevalece a GPL. Os componentes de terceiros mantêm suas próprias licenças (ver acima). O nome "Maciel Watermark Studio" e o ícone são a identidade do autor: a GPL não autoriza usá-los para se passar pelo programa original.

---

© 2026 Maciel — Software livre sob a GNU GPL-3.0-or-later. Programa brasileiro 🇧🇷, desenvolvido por Maciel.
