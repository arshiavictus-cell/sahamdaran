@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

:root {
  --bg: #0b1020;
  --panel: #131a2b;
  --panel-2: #1a2338;
  --border: rgba(255,255,255,0.08);
  --text: #eef3ff;
  --muted: #a5b1c7;
  --primary: #2dd4bf;
  --primary-2: #14b8a6;
  --danger: #ef4444;
}

* { box-sizing: border-box; }
html, body { padding: 0; margin: 0; background: var(--bg); color: var(--text); font-family: Vazirmatn, sans-serif; }
a { color: inherit; text-decoration: none; }
button, input, textarea { font: inherit; }
body { direction: rtl; }

.layout-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 340px 1fr;
}

.sidebar {
  border-left: 1px solid var(--border);
  background: linear-gradient(180deg, #0f172a, #111827);
  padding: 20px;
}

.main-panel {
  background: radial-gradient(circle at top, rgba(45,212,191,0.08), transparent 30%), #0b1020;
}

.card {
  background: rgba(19, 26, 43, 0.92);
  border: 1px solid var(--border);
  border-radius: 22px;
  backdrop-filter: blur(14px);
}

.input, .textarea {
  width: 100%;
  background: #0f172a;
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 14px;
  padding: 12px 14px;
}

.btn {
  border: 0;
  border-radius: 14px;
  padding: 12px 18px;
  cursor: pointer;
  transition: 0.2s ease;
}

.btn-primary { background: linear-gradient(135deg, var(--primary), var(--primary-2)); color: #042f2e; font-weight: 700; }
.btn-secondary { background: #1e293b; color: var(--text); }
.btn:hover { transform: translateY(-1px); }

.auth-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.auth-card {
  width: min(460px, 100%);
  padding: 28px;
}

.chat-list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 18px;
  margin-bottom: 10px;
  background: rgba(255,255,255,0.03);
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #22c55e, #06b6d4);
  color: white;
  font-weight: 800;
}

.messages {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: calc(100vh - 88px);
  overflow: auto;
}

.message-bubble {
  max-width: min(72%, 720px);
  padding: 12px 14px;
  border-radius: 18px;
  line-height: 1.8;
}

.message-own {
  align-self: flex-start;
  background: linear-gradient(135deg, #14b8a6, #0f766e);
  color: white;
}

.message-other {
  align-self: flex-end;
  background: #172033;
  border: 1px solid var(--border);
}

.composer {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  padding: 16px 24px 24px;
}

.topbar {
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  border-bottom: 1px solid var(--border);
  background: rgba(11, 16, 32, 0.65);
  backdrop-filter: blur(12px);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(45,212,191,0.12);
  color: #7dd3fc;
  border: 1px solid rgba(45,212,191,0.22);
  border-radius: 999px;
  padding: 8px 12px;
  font-size: 13px;
}

@media (max-width: 900px) {
  .layout-shell { grid-template-columns: 1fr; }
  .sidebar { display: none; }
  .message-bubble { max-width: 88%; }
}
