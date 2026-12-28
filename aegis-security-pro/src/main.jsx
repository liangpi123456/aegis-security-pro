import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck, LayoutDashboard, ScanSearch, Shield, Activity,
  Network, Settings, FileSearch, CheckCircle2, AlertTriangle,
  FolderOpen, LockKeyhole, Zap
} from "lucide-react";
import "./style.css";

const nav = [
  ["概览", LayoutDashboard],
  ["病毒查杀", ScanSearch],
  ["实时防护", Shield],
  ["系统优化", Activity],
  ["网络防护", Network],
  ["隔离区", LockKeyhole],
  ["设置", Settings]
];

function App() {
  const [active, setActive] = useState("概览");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function chooseAndScan() {
    // File selection is deliberately handled in the renderer. The actual scan
    // runs in Electron's main process through a narrow, context-isolated IPC API.
    const input = document.createElement("input");
    input.type = "file";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      setBusy(true);
      setResult(null);
      try {
        // Electron's web File object exposes a path in desktop builds.
        const filePath = file.path;
        if (!filePath) throw new Error("无法读取本地路径。请在 Electron 桌面应用中运行。");
        const scan = await window.aegis.scanFile(filePath);
        setResult(scan);
      } catch (e) {
        setResult({ error: e.message });
      } finally {
        setBusy(false);
      }
    };
    input.click();
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><ShieldCheck size={23}/></div>
          <div><strong>AEGIS</strong><small>SECURITY PRO</small></div>
        </div>
        <div className="nav-label">安全中心</div>
        {nav.map(([label, Icon]) => (
          <button key={label} className={`nav-item ${active === label ? "active" : ""}`}
            onClick={() => setActive(label)}>
            <Icon size={18}/><span>{label}</span>
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="edition">专业版 PRO <span>0.1.0</span></div>
          <div className="local">本地运行 · 演示版本</div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><span className="crumb">安全中心</span><span className="slash">/</span>{active}</div>
          <div className="top-status"><i/> 本地防护面板</div>
        </header>

        {active === "概览" ? (
          <>
            <section className="welcome">
              <div>
                <div className="eyebrow">AEGIS SECURITY PRO</div>
                <h1>守护每一份数字资产。</h1>
                <p>集中管理设备安全状态、扫描任务与防护模块。</p>
              </div>
              <div className="hero-shield"><ShieldCheck size={68}/></div>
            </section>

            <section className="health-card">
              <div className="health-icon"><ShieldCheck size={27}/></div>
              <div className="health-copy">
                <strong>安全中心已就绪</strong>
                <span>当前为开发预览版，尚未启用系统级实时防护。</span>
              </div>
              <span className="pill warning"><i/> 需要配置</span>
            </section>

            <div className="section-heading"><h2>安全工具</h2><span>选择一项任务开始</span></div>
            <section className="tools-grid">
              <button className="tool-card primary-tool" onClick={chooseAndScan} disabled={busy}>
                <div className="tool-icon blue"><ScanSearch size={22}/></div>
                <strong>{busy ? "正在扫描…" : "自定义文件扫描"}</strong>
                <span>选择单个文件，计算 SHA-256 并检查 EICAR 测试特征</span>
                <b>开始扫描 <span>→</span></b>
              </button>
              <div className="tool-card">
                <div className="tool-icon green"><Shield size={22}/></div>
                <strong>实时防护</strong><span>规划中：文件行为监控与恶意进程检测</span>
                <em>尚未实现</em>
              </div>
              <div className="tool-card">
                <div className="tool-icon purple"><Network size={22}/></div>
                <strong>网络防护</strong><span>规划中：恶意网址与网络连接风险提示</span>
                <em>尚未实现</em>
              </div>
              <div className="tool-card">
                <div className="tool-icon orange"><Zap size={22}/></div>
                <strong>系统优化</strong><span>规划中：启动项与系统资源管理</span>
                <em>尚未实现</em>
              </div>
            </section>

            {result && (
              <section className={`result-card ${result.error || result.detected ? "result-alert" : ""}`}>
                <div className="result-title">
                  {result.error || result.detected ? <AlertTriangle size={20}/> : <CheckCircle2 size={20}/>}
                  <strong>{result.error ? "扫描未完成" : "扫描结果"}</strong>
                </div>
                {result.error ? <p>{result.error}</p> : <>
                  <p><b>{result.fileName}</b> · {result.size.toLocaleString()} bytes</p>
                  <p>{result.status}</p>
                  <code>{result.sha256}</code>
                  <small>{result.note}</small>
                </>}
              </section>
            )}
          </>
        ) : (
          <section className="placeholder">
            <div className="placeholder-icon"><FileSearch size={30}/></div>
            <h2>{active}</h2>
            <p>此模块已纳入 Aegis 专业版规划，当前开发预览版尚未实现。</p>
            <button onClick={() => setActive("概览")}>返回安全概览</button>
          </section>
        )}
        <footer>AEGIS SECURITY PRO · 开发预览版 · 不可替代 Windows Defender 或专业安全软件</footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
