export const GITHUB_REPO = "https://github.com/ClaudioGuevaraDev/databara-app";
export const GITHUB_ISSUES = `${GITHUB_REPO}/issues`;
export const GITHUB_RELEASES = `${GITHUB_REPO}/releases`;

export const VERSION = `v${process.env.NEXT_PUBLIC_VERSION}`;

const RELEASE_BASE = `${GITHUB_REPO}/releases/download/${VERSION}`;

export const DOWNLOADS = {
  windows: [
    { label: ".exe", url: `${RELEASE_BASE}/Databara_${process.env.NEXT_PUBLIC_VERSION}_x64-setup.exe` },
  ],
  macos: [
    { label: ".dmg", url: `${RELEASE_BASE}/Databara_${process.env.NEXT_PUBLIC_VERSION}_universal.dmg` },
  ],
  linux: [
    { label: ".AppImage", url: `${RELEASE_BASE}/Databara_${process.env.NEXT_PUBLIC_VERSION}_amd64.AppImage` },
    { label: ".deb", url: `${RELEASE_BASE}/Databara_${process.env.NEXT_PUBLIC_VERSION}_amd64.deb` },
    { label: ".rpm", url: `${RELEASE_BASE}/Databara-${process.env.NEXT_PUBLIC_VERSION}-1.x86_64.rpm` },
  ],
} as const;

export const ENGINES = [
  { name: "PostgreSQL", logo: "postgres" },
  { name: "MySQL", logo: "mysql" },
  { name: "MariaDB", logo: "mariadb" },
  { name: "SQLite", logo: "sqlite" },
  { name: "SQL Server", logo: "mssql" },
] as const;

export const FEATURES = [
  {
    title: "Five databases, one client",
    description:
      "Connect to PostgreSQL, MySQL, MariaDB, SQLite and SQL Server from a single fast, native app — no Electron bloat.",
    icon: "database",
  },
  {
    title: "Schema explorer",
    description:
      "Browse schemas, tables, views, columns and indexes in a resizable tree that jumps straight to what you select.",
    icon: "tree",
  },
  {
    title: "Smart SQL editor",
    description:
      "A Monaco-powered editor with schema-aware autocompletion for tables, columns and aliases, so you write queries faster.",
    icon: "code",
  },
  {
    title: "Multi-connection workspace",
    description:
      "Open many databases across engines at once. Every query tab keeps its own SQL and results.",
    icon: "tabs",
  },
  {
    title: "Results, your way",
    description:
      "Page through rows (50–500 at a time), switch between Table and JSON views, and read typed values at a glance.",
    icon: "rows",
  },
  {
    title: "Export to CSV & JSON",
    description:
      "Save the current page or the full result set as CSV or JSON, to any location you pick.",
    icon: "export",
  },
  {
    title: "One-click .sql backups",
    description:
      "Dump schema and data to a .sql file with live progress. Available for PostgreSQL and SQLite.",
    icon: "backup",
  },
  {
    title: "Portable configuration",
    description:
      "Export your connections and settings to a file and import them on another machine — passwords optional.",
    icon: "sync",
  },
  {
    title: "Keyboard-first",
    description:
      "Run queries, switch tabs, page results and more with global shortcuts. Press Ctrl/Cmd + / for the full list.",
    icon: "keyboard",
  },
  {
    title: "Secure by default",
    description:
      "Passwords are kept in your OS keychain — Credential Manager, Keychain or Secret Service — never in plain text.",
    icon: "shield",
  },
  {
    title: "Speaks your language",
    description:
      "A polished interface localized into 9 languages, including English, Spanish, French, German and more.",
    icon: "globe",
  },
  {
    title: "Light, dark & cross-platform",
    description:
      "Light, dark or system theme, native installers for Windows, macOS and Linux, and a built-in auto-updater.",
    icon: "devices",
  },
] as const;
