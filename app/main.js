// Copyright (C) 2026 Maciel
// Maciel Watermark Studio — software livre sob a GNU GPL v3 ou posterior.
// Veja o arquivo LICENSE na raiz do projeto.
// Maciel Watermark Studio — versão desktop (Windows)
// Programa brasileiro, desenvolvido por Maciel. Processamento 100% local.
const { app, BrowserWindow, Menu, dialog, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');

app.setName('Maciel Watermark Studio');

// Instância única: abrir de novo foca a janela existente.
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
}

let mainWindow = null;

function termosPath() {
  // Instalado junto ao programa (ao lado do executável) ou em desenvolvimento.
  const candidates = [
    path.join(path.dirname(process.execPath), 'TERMOS-DE-SERVICO.txt'),
    path.join(__dirname, '..', 'TERMOS-DE-SERVICO.txt'),
    path.join(__dirname, 'TERMOS-DE-SERVICO.txt'),
  ];
  return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 620,
    title: 'Maciel Watermark Studio',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#1a1d22',
    autoHideMenuBar: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Links externos (se houver) abrem no navegador padrão, nunca dentro do app.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://') && !url.startsWith('blob:')) {
      event.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });

  mainWindow.on('closed', () => { mainWindow = null; });
}

function buildMenu() {
  const template = [
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Termos de Serviço',
          click: () => shell.openPath(termosPath()),
        },
        { type: 'separator' },
        { label: 'Sair', accelerator: 'Alt+F4', click: () => app.quit() },
      ],
    },
    {
      label: 'Editar',
      submenu: [
        { label: 'Desfazer', accelerator: 'CmdOrCtrl+Z', role: 'undo' },
        { label: 'Refazer', accelerator: 'CmdOrCtrl+Y', role: 'redo' },
        { type: 'separator' },
        { label: 'Recortar', accelerator: 'CmdOrCtrl+X', role: 'cut' },
        { label: 'Copiar', accelerator: 'CmdOrCtrl+C', role: 'copy' },
        { label: 'Colar', accelerator: 'CmdOrCtrl+V', role: 'paste' },
        { label: 'Selecionar tudo', accelerator: 'CmdOrCtrl+A', role: 'selectAll' },
      ],
    },
    {
      label: 'Exibir',
      submenu: [
        { label: 'Recarregar', accelerator: 'CmdOrCtrl+R', role: 'reload' },
        { type: 'separator' },
        { label: 'Aumentar zoom', accelerator: 'CmdOrCtrl+=', role: 'zoomIn' },
        { label: 'Diminuir zoom', accelerator: 'CmdOrCtrl+-', role: 'zoomOut' },
        { label: 'Zoom padrão', accelerator: 'CmdOrCtrl+0', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'Tela cheia', accelerator: 'F11', role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Ajuda',
      submenu: [
        {
          label: 'Sobre o Maciel Watermark Studio',
          click: async () => {
            await dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Sobre',
              message: 'Maciel Watermark Studio',
              detail:
                'Versão 1.1.0\n' +
                'Programa brasileiro, desenvolvido por Maciel.\n\n' +
                'Aplica marca d\'água em fotos e vídeos com processamento ' +
                '100% local: seus arquivos não saem do seu computador.',
              buttons: ['OK'],
            });
          },
        },
        {
          label: 'Termos de Serviço',
          click: () => shell.openPath(termosPath()),
        },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// Salvamento: qualquer download (foto, vídeo ou .zip gerado pelo programa)
// abre a janela nativa "Salvar como" do Windows e grava no local escolhido.
function setupDownloads() {
  session.defaultSession.on('will-download', async (event, item) => {
    const suggested = item.getFilename() || 'arquivo';
    const ext = path.extname(suggested).replace('.', '').toLowerCase();
    const filters = ext
      ? [{ name: ext.toUpperCase(), extensions: [ext] }, { name: 'Todos os arquivos', extensions: ['*'] }]
      : [{ name: 'Todos os arquivos', extensions: ['*'] }];
    const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
      title: 'Salvar como',
      defaultPath: path.join(app.getPath('downloads'), suggested),
      filters,
    });
    if (canceled || !filePath) {
      item.cancel();
      return;
    }
    item.setSavePath(filePath);
  });
}

app.whenReady().then(() => {
  buildMenu();
  setupDownloads();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('second-instance', () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
