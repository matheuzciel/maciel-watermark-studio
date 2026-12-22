<p align="center">
  <img src="docs/banner.png" alt="Maciel Watermark Studio — Marca d'água em fotos e vídeos, 100% local, programa brasileiro" width="100%">
</p>

<p align="center">
  <a href="https://github.com/matheuzciel/maciel-watermark-studio/releases/latest"><img src="https://img.shields.io/github/v/release/matheuzciel/maciel-watermark-studio?label=vers%C3%A3o&color=7fb3d5" alt="Versão mais recente"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-GPL--3.0--or--later-blue.svg" alt="Licença GPL-3.0-or-later"></a>
  <img src="https://img.shields.io/badge/plataforma-Windows%20x64%20%7C%20x86-555.svg" alt="Windows 64 e 32 bits">
  <img src="https://img.shields.io/badge/processamento-100%25%20local-2ea44f.svg" alt="Processamento 100% local">
</p>

<p align="center">
  <strong>Marca d'água profissional em fotos e vídeos — em lote, com GPU e sem enviar nada para a nuvem.</strong><br>
  Envie o arquivo, ajuste a marca do seu jeito e baixe o resultado pronto para postar.
</p>

<p align="center">
  <a href="https://github.com/matheuzciel/maciel-watermark-studio/releases/download/v1.1.0/MacielWatermarkStudio-Setup-1.1.0.exe"><strong>⬇ Baixar para Windows 64 bits</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/matheuzciel/maciel-watermark-studio/releases/latest">Todas as opções de download</a>
</p>

> **English summary:** Maciel Watermark Studio is a Brazilian Windows app for applying watermarks (text or logo) to photos and videos, one by one or in batches. Video conversion is frame-accurate (Mediabunny + WebCodecs) with quality presets and GPU/CPU acceleration. Everything is processed locally — no uploads, no account. Installer and portable builds for 64-bit and 32-bit Windows. Interface in Portuguese, English and Spanish. Free software under the GNU GPL v3 or later.

---

## 📥 Download

| Versão | Para quem | Link |
|---|---|---|
| **Instalador 64 bits (x64)** | A maioria dos computadores atuais | [MacielWatermarkStudio-Setup-1.1.0.exe](https://github.com/matheuzciel/maciel-watermark-studio/releases/download/v1.1.0/MacielWatermarkStudio-Setup-1.1.0.exe) |
| **Instalador 32 bits (x86)** | Computadores mais antigos | [MacielWatermarkStudio-Setup-1.1.0-x86.exe](https://github.com/matheuzciel/maciel-watermark-studio/releases/download/v1.1.0/MacielWatermarkStudio-Setup-1.1.0-x86.exe) |
| **Portable 64 bits (x64)** | Sem instalar — roda até do pendrive | [MacielWatermarkStudio-Portable-1.1.0-x64.zip](https://github.com/matheuzciel/maciel-watermark-studio/releases/download/v1.1.0/MacielWatermarkStudio-Portable-1.1.0-x64.zip) |
| **Portable 32 bits (x86)** | Sem instalar, para PCs antigos | [MacielWatermarkStudio-Portable-1.1.0-x86.zip](https://github.com/matheuzciel/maciel-watermark-studio/releases/download/v1.1.0/MacielWatermarkStudio-Portable-1.1.0-x86.zip) |

O instalador não precisa de administrador. Como ele ainda não tem assinatura digital, o Windows pode mostrar o aviso de **“editor desconhecido”** — clique em **Mais informações → Executar assim mesmo**.

---

## 🖼️ Conheça o programa

### Tela principal — envie, ajuste, baixe

Arraste suas fotos ou vídeos para a janela (ou escolha do aparelho) e veja o resultado na prévia em tempo real. Dá para enviar vários arquivos de uma vez e aplicar a mesma marca em todos. Ao lado, os **presets salvos** guardam suas marcas favoritas para reaplicar com um toque, com exportar/importar como backup.

![Tela principal do Maciel Watermark Studio, com a área de envio, a prévia da foto e os presets salvos](docs/screenshots/tela-principal.png)

### Marca em texto

Escreva seu @, nome ou aviso, escolha fonte e cor (com seletor de cor livre), e ajuste tamanho, opacidade e inclinação. A sombra ajuda a marca a aparecer em fundos claros e escuros, e a plaquinha semitransparente atrás do texto é opcional.

<p align="center">
  <img src="docs/screenshots/marca-texto.png" alt="Painel da marca em texto: texto, fonte, cor, tamanho, opacidade, inclinação, sombra e fundo atrás da marca" width="420">
</p>

### Marca em logo, com fundo transparente

Envie a imagem da sua logo: se ela tiver fundo sólido (branco, preto…), o programa remove automaticamente e só o desenho entra na marca. O **zoom vai até 200%** da largura da foto ou do vídeo — ela pode passar das bordas, é só arrastar na prévia para posicionar.

<p align="center">
  <img src="docs/screenshots/marca-logo.png" alt="Painel da logo: envio da imagem, fundo transparente, força da remoção, zoom até 200%, opacidade, inclinação e sombra" width="420">
</p>

### Baixar o resultado — qualidade e GPU

Escolha o formato da foto e a qualidade do vídeo: **Qualidade máxima**, **Equilibrada** (resolução original até 1080p), **Velocidade** (até 720p/30 fps) ou **480p**. A conversão é **quadro a quadro nos tempos originais** — sem câmera lenta, sem perder o som — e usa a **placa de vídeo (GPU)** para ir mais rápido, voltando sozinha para o automático se a placa não der conta do arquivo.

<p align="center">
  <img src="docs/screenshots/baixar-resultado.png" alt="Painel de download: formato PNG, conversão de vídeo equilibrada até 1080p e aceleração por GPU" width="420">
</p>

### Para onde o programa pode evoluir

Esta é a primeira versão pública, já funcionando. No radar para as próximas: cortar o trecho do vídeo antes de marcar, marca que se move pelo vídeo, exportar já no tamanho do Instagram/TikTok/YouTube e texto automático (data, nome do arquivo, @ do canal).

![Cartões com ideias de evolução do Maciel Watermark Studio](docs/screenshots/evolucao.png)

---

## ✨ Recursos

- **Fotos e vídeos**, um de cada vez ou **em lote** — a mesma marca em vários arquivos de uma vez
- Marca em **texto ou logo**, com **fundo transparente** automático para a logo
- **Zoom da logo até 200%** e posicionamento **arrastando direto na prévia**
- Distribuição **única ou em ladrilho** — marca repetida, reta ou diagonal
- **Presets** de marcas favoritas, com exportar/importar como backup
- Vídeo convertido **quadro a quadro nos tempos originais** (Mediabunny + WebCodecs): sem câmera lenta, duração e som preservados
- Qualidades: **Qualidade máxima**, **Equilibrada** (até 1080p), **Velocidade** (até 720p/30 fps) e **480p** (até 854×480/30 fps)
- **Aceleração por GPU**, automática ou por processador (CPU)
- Saída em **MP4/H.264 com áudio AAC**, com alternativas automáticas quando necessário
- Salvamento pela janela nativa **“Salvar como”** do Windows; lote sai em um único **.zip**
- Interface em **Português, English e Español**
- Temas **Clara, Tradicional e Midnight**, em azul pastel profissional

## 🔒 Privacidade

Tudo acontece **no seu próprio computador**: nenhum arquivo é enviado para servidor algum, não precisa de conta e não há coleta de dados. É só baixar e usar.

## 🛠️ Compilar a partir do código-fonte

Requer [Node.js](https://nodejs.org) e, para gerar o instalador, o [NSIS](https://nsis.sourceforge.io).

```bash
npm install

npm run package:x64     # empacota o programa 64 bits (gera dist/)
npm run package:x86     # empacota o programa 32 bits
npm run installer:x64   # gera o instalador 64 bits (requer NSIS)
npm run installer:x86   # gera o instalador 32 bits (requer NSIS)
npm run portable:x64    # gera o pacote portable 64 bits em release/
npm run portable:x86    # gera o pacote portable 32 bits em release/
# ou tudo de uma vez: npm run build:x64 / npm run build:x86
``` Componentes de terceiros e suas licenças estão em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## 📄 Licença e termos

Software livre sob a **GNU General Public License v3.0 ou posterior** — veja [LICENSE](LICENSE). Os [Termos de Serviço](TERMOS-DE-SERVICO.txt) tratam do uso do programa (privacidade, responsabilidade pelo conteúdo e lei brasileira); em caso de conflito quanto ao código, prevalece a GPL.

## 💬 Contato

- **Discord:** m4thuza.tv ou m4thusa
- **E-mail:** matheuzciel@hotmail.com

<p align="center">
  <sub>🇧🇷 Maciel Watermark Studio · Programa brasileiro · Software livre (GPL-3.0-or-later)</sub>
</p>
