# Aegis Security Pro — Windows 安装包构建版

这是 Aegis Security Pro 的开发预览项目。项目已配置 Windows 云端构建流程，可自动生成标准 `.exe` 安装向导，无需在用户电脑上运行 BAT。

## 自动生成 Windows 安装包

1. 将本项目源码上传到你自己的 GitHub 仓库（建议设为 Private）。
2. 打开仓库的 **Actions** 页面。
3. 选择 **Build Windows Installer**，点击 **Run workflow**。
4. 构建成功后打开本次运行记录，在 **Artifacts** 下载 `Aegis-Security-Pro-Windows-Installer`。
5. 解压后运行 `Aegis-Security-Pro-Setup-0.1.0.exe`。

也可以推送 `v` 开头的版本标签来触发构建。

## 当前真实具备的功能

- Windows 桌面窗口与深色安全中心界面
- 单个普通文件选择
- 在 Electron 主进程中计算文件 SHA-256
- 内置 EICAR 测试字符串识别（用于验证杀毒软件测试流程）
- 扫描结果展示

## 尚未实现

- 通用恶意软件检测 / 病毒特征库
- 实时文件防护 / 进程行为监控
- 内核驱动、网络过滤、防火墙
- 隔离区、自动更新、云端信誉服务
- 系统清理、启动项管理

**重要：** “未命中 EICAR”不代表文件安全。本项目当前是开发骨架和扫描流程演示，不能替代 Microsoft Defender 或商业杀毒软件。请保持 Windows Defender 开启，不要将此预览版用于保护生产设备。

## 本地开发（可选）

需要 Node.js 20 LTS 或更新的 LTS 版本：

```bash
npm install
npm run dev
```

## 安全设计约束

- Electron 开启 `contextIsolation`、关闭 `nodeIntegration`、启用 sandbox。
- 渲染进程不直接访问 Node.js。
- 文件扫描通过最小化 IPC 接口交给主进程。
- MVP 限制单文件最大 100 MB，避免一次性读取超大文件导致内存压力。
- 后续隔离功能必须采用原子移动、权限控制、哈希校验和恢复流程；不能静默删除用户文件。
