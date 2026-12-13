const { app, BrowserWindow, Menu, shell, dialog } = require("electron");
const path = require("path");
const http = require("http");
const fs = require("fs");
const { spawn } = require("child_process");

const FRONTEND_URL = process.env.SCHOLARSYNC_DESKTOP_URL || "http://localhost:3000";
const BACKEND_HEALTH_URL = "http://localhost:5000/health";

let mainWindow = null;
const spawnedChildren = [];

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitForUrl(url, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await checkUrl(url)) return true;
    await new Promise((r) => setTimeout(r, 800));
  }
  return false;
}

function findWorkspaceRoot() {
  const candidates = [
    path.resolve(__dirname, ".."),
    process.cwd(),
    path.resolve(process.execPath, "..", ".."),
    path.resolve(process.execPath, "..", "..", ".."),
    path.resolve(process.execPath, "..", "..", "..", ".."),
  ];
  for (const dir of candidates) {
    if (
      fs.existsSync(path.join(dir, "frontend", "package.json")) &&
      fs.existsSync(path.join(dir, "backend", "package.json"))
    ) {
      return dir;
    }
  }
  return null;
}

function spawnWorkspaceProcess(name, cwd, npmScript) {
  const isWin = process.platform === "win32";
  const child = spawn(isWin ? "npm.cmd" : "npm", ["run", npmScript], {
    cwd,
    stdio: "ignore",
    detached: false,
    windowsHide: true,
    shell: isWin,
  });
  child.on("error", (err) => {
    console.error(`[Desktop] Failed to start ${name}:`, err.message);
  });
  spawnedChildren.push(child);
}

function buildAppMenu() {
  const template = [
    {
      label: "ScholarSync",
      submenu: [
        {
          label: "Library Home",
          accelerator: "CmdOrCtrl+H",
          click: () => mainWindow && mainWindow.loadURL(FRONTEND_URL),
        },
        {
          label: "Settings & Themes",
          accelerator: "CmdOrCtrl+,",
          click: () => mainWindow && mainWindow.loadURL(`${FRONTEND_URL}/settings`),
        },
        {
          label: "Admin Portal",
          click: () => mainWindow && mainWindow.loadURL(`${FRONTEND_URL}/admin-login`),
        },
        { type: "separator" },
        {
          label: "Swagger API Docs",
          click: () => shell.openExternal("http://localhost:5000/api-docs"),
        },
        { type: "separator" },
        { role: "quit", label: "Exit ScholarSync" },
      ],
    },
    {
      label: "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "selectAll" },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

async function createWindow() {
  const iconPath = path.join(__dirname, "assets", "icon.png");

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 380,
    minHeight: 680,
    title: "ScholarSync",
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    backgroundColor: "#f8f4e9",
    autoHideMenuBar: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  buildAppMenu();

  // Keep Clerk auth & app navigation internal; open external target=_blank links in system browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (
      url.startsWith(FRONTEND_URL) ||
      url.includes("clerk") ||
      url.includes("accounts.google.com")
    ) {
      return { action: "allow" };
    }
    shell.openExternal(url);
    return { action: "deny" };
  });

  await mainWindow.loadFile(path.join(__dirname, "splash.html"));

  const workspaceRoot = findWorkspaceRoot();
  const backendUp = await checkUrl(BACKEND_HEALTH_URL);
  const frontendUp = await checkUrl(FRONTEND_URL);

  if (!backendUp && workspaceRoot) {
    const hasDist = fs.existsSync(path.join(workspaceRoot, "backend", "dist", "server.js"));
    spawnWorkspaceProcess(
      "backend",
      path.join(workspaceRoot, "backend"),
      hasDist ? "start" : "dev"
    );
  }

  if (!frontendUp && workspaceRoot) {
    const hasNextBuild = fs.existsSync(path.join(workspaceRoot, "frontend", ".next", "BUILD_ID"));
    spawnWorkspaceProcess(
      "frontend",
      path.join(workspaceRoot, "frontend"),
      hasNextBuild ? "start" : "dev"
    );
  }

  const ready = frontendUp || (await waitForUrl(FRONTEND_URL, 45000));
  if (ready && mainWindow && !mainWindow.isDestroyed()) {
    await mainWindow.loadURL(FRONTEND_URL);
  } else if (mainWindow && !mainWindow.isDestroyed()) {
    dialog.showErrorBox(
      "ScholarSync Server Not Reachable",
      `Could not connect to ${FRONTEND_URL}.\n\nPlease make sure ScholarSync backend & frontend are running (npm run dev:backend and npm run dev:frontend), or set SCHOLARSYNC_DESKTOP_URL.`
    );
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

function cleanupChildren() {
  for (const child of spawnedChildren) {
    try {
      if (process.platform === "win32" && child.pid) {
        spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
          windowsHide: true,
          stdio: "ignore",
        });
      } else {
        child.kill();
      }
    } catch {
      // Ignore cleanup errors
    }
  }
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(createWindow);

  app.on("window-all-closed", () => {
    cleanupChildren();
    if (process.platform !== "darwin") {
      app.quit();
    }
  });

  app.on("before-quit", cleanupChildren);
}
