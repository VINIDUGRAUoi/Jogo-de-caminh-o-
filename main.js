const { app, BrowserWindow } = require('electron');
function criar() {
  const win = new BrowserWindow({ width: 1280, height: 720, autoHideMenuBar: true, backgroundColor: '#0b1a24' });
  win.loadFile('www/index.html');
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
}
app.whenReady().then(criar);
app.on('window-all-closed', () => app.quit());
