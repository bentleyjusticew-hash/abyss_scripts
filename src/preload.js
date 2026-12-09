const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("abyssDesktop", {
  notify: (payload) => ipcRenderer.invoke("abyss:notify", payload)
});
