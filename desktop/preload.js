const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("scholarSyncDesktop", {
  isDesktopApp: true,
  platform: process.platform,
});
