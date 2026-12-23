// ============================================================
// open-toolkit 收藏数据（唯一人工维护的数据源）
// 维护规则见仓库根目录 AGENTS.md，要点：
//   - 新增工具：追加到 TOOLS 数组末尾，不要重排已有条目
//   - status 取值: in-use | trial | backup | deprecated
//   - star / 最近推送等动态统计不在此文件：由 GitHub Actions
//     每日生成到 data/gh-meta.js（勿手动编辑）
//   - tags 用小写英文，优先复用已有标签；description 用中文一句话
// ============================================================

const TOOLS = [
  {
    name: "ripgrep",
    url: "https://github.com/BurntSushi/ripgrep",
    homepage: "",
    logo: "",
    category: "CLI 检索",
    tags: ["cli", "rust", "search", "grep"],
    status: "in-use",
    pinned: true,
    description: "极速的递归正则搜索工具，自动遵循 .gitignore，grep 的现代替代品。",
    notes: "日常代码检索主力。常用：rg \"pattern\" -l；与 fzf 组合可做交互式搜索。",
    addedAt: "2026-11-08"
  },
  {
    name: "fzf",
    url: "https://github.com/junegunn/fzf",
    homepage: "https://junegunn.github.io/fzf/",
    logo: "assets/logos/fzf.png",
    category: "CLI 效率",
    tags: ["cli", "go", "fuzzy-finder", "shell"],
    status: "in-use",
    pinned: true,
    description: "命令行模糊搜索器，可为任意列表提供交互式筛选，支持 vim / tmux 集成。",
    notes: "Ctrl-R 搜历史命令、Ctrl-T 选文件，装上 shell 集成后就回不去了。",
    addedAt: "2026-11-08"
  },
  {
    name: "lazygit",
    url: "https://github.com/jesseduffield/lazygit",
    homepage: "",
    logo: "assets/logos/lazygit.png",
    category: "CLI 效率",
    tags: ["cli", "go", "git", "tui"],
    status: "in-use",
    pinned: false,
    description: "终端里的 Git 图形界面，用键盘完成暂存、变基、冲突解决等操作。",
    notes: "交互式 rebase 和 cherry-pick 特别好用；界面内按 ? 查看全部快捷键。",
    addedAt: "2026-11-08"
  },
  {
    name: "HTTPie",
    url: "https://github.com/httpie/cli",
    homepage: "https://httpie.io",
    logo: "",
    category: "网络调试",
    tags: ["cli", "python", "http", "curl"],
    status: "backup",
    pinned: false,
    description: "人性化的命令行 HTTP 客户端，JSON 支持与语法高亮出色，curl 的易用替代品。",
    notes: "2024 年底后上游更新放缓，作为 curl 的备选保留。",
    addedAt: "2026-11-08"
  },
  {
    name: "excalidraw",
    url: "https://github.com/excalidraw/excalidraw",
    homepage: "https://excalidraw.com",
    logo: "",
    category: "绘图白板",
    tags: ["typescript", "web", "whiteboard", "diagram"],
    status: "in-use",
    pinned: false,
    description: "手绘风格虚拟白板，随手画架构图与流程图，支持协作与端到端加密。",
    notes: "画架构草图首选，可导出 PNG/SVG；VS Code 插件支持本地编辑 .excalidraw 文件。",
    addedAt: "2026-11-08"
  },
  {
    name: "WuPage Translator",
    url: "https://github.com/mr-wuliu/wupage",
    homepage: "https://wupage.mrwuliu.top/",
    logo: "assets/logos/wupage.png",
    category: "浏览器扩展",
    tags: ["browser-extension", "translation", "typescript"],
    status: "in-use",
    pinned: false,
    description: "浏览器翻译扩展：网页全文、视频字幕、图片与 PDF 翻译，支持双语对照与本地离线翻译。",
    notes: "支持划词查词、段落翻译、OCR 图片翻译；内置多家免费翻译服务，也可接 DeepL / OpenAI 兼容接口或本地模型。Edge / Firefox 商店可直接安装，Chrome 需从 Releases 解压加载。",
    addedAt: "2026-11-08"
  },
  {
    name: "Oink",
    url: "https://github.com/oinkvm/oink",
    homepage: "",
    logo: "",
    category: "跨设备协作",
    tags: ["rust", "kvm", "cross-platform", "clipboard-sync"],
    status: "in-use",
    pinned: false,
    description: "软件 KVM：一套键鼠控制多台 Mac/Windows 电脑，并同步剪贴板、拖放与音频。",
    notes: "P2P 架构，无需指定主控设备，自动发现局域网设备，流量默认加密。macOS 仅支持 Apple Silicon（14.2+），Windows 需 10 22H2+/11（x64）。从 GitHub Releases 下载安装，SmartScreen 可能提示未知发布者。",
    addedAt: "2026-11-08"
  },
  {
    name: "JarkViewer",
    url: "https://github.com/jark006/JarkViewer",
    homepage: "",
    logo: "assets/logos/jarkviewer.png",
    category: "图片查看",
    tags: ["windows", "image-viewer", "raw", "media-player"],
    status: "in-use",
    pinned: false,
    description: "Windows 原生看图软件，支持 HEIC/AVIF/RAW 等海量格式，集编辑标注、批量处理与音视频播放于一体。",
    notes: "单文件免安装，支持 winget / scoop 安装；EXIF 面板可查看 StableDiffusion / ComfyUI 提示词；资源管理器缩略图需保留 JarkThumbnailProvider.dll 并在设置中注册。",
    addedAt: "2026-11-17"
  },
  {
    name: "Tera Term",
    url: "https://github.com/TeraTermProject/teraterm",
    homepage: "https://teratermproject.github.io/",
    logo: "assets/logos/teraterm.png",
    category: "网络调试",
    tags: ["windows", "terminal", "ssh", "serial-port"],
    status: "in-use",
    pinned: false,
    description: "老牌 Windows 终端模拟器，支持串口、Telnet、SSH 连接，内置 TTL 宏脚本与日志功能。",
    notes: "BSD 许可，Tera Term Pro 2.3 官方公认后继版；安装包从 GitHub Releases 下载，二进制经 SignPath 代码签名；TTL 宏可自动化重复操作，界面支持多语言文件。",
    addedAt: "2026-11-17"
  },
  {
    name: "HerdrDroid",
    url: "https://github.com/BillJr99/HerdrDroid",
    homepage: "",
    logo: "",
    category: "AI 编程",
    tags: ["android", "ssh", "ai-agents", "remote-control"],
    status: "trial",
    pinned: false,
    description: "手机端 AI 编码代理遥控器：经 SSH 连入运行 herdr 的电脑，查看状态、应答提问、派发任务。",
    notes: "实验性软件，从 GitHub Releases 下载 APK 侧载安装；电脑端需运行 herdr 且 SSH 可达（python3 用于聊天/文件视图）；支持 Claude Code、Codex、Grok、Copilot CLI、OpenCode 等十余种代理；密钥与聊天仅存手机，Android Keystore 加密。",
    addedAt: "2026-11-20"
  },
  {
    name: "Nova 星语输入法",
    url: "https://github.com/nova-ime/nova-windows",
    homepage: "https://github.com/nova-ime/nova-windows/releases/latest",
    logo: "assets/logos/nova-ime.png",
    category: "输入法",
    tags: ["input-method", "rime", "gpt2", "pinyin"],
    status: "in-use",
    pinned: false,
    description: "本地运行、不联网的中文整句输入法，Rime 引擎 + GPT-2 模型整句重打分。",
    notes: "从小狼毫分叉。Releases 下载安装包（约 150MB）双击安装，无签名，SmartScreen 点「仍要运行」；支持全拼及自然码/小鹤/微软/搜狗双拼，与官方小狼毫可共存（用户目录 %APPDATA%\\Nova）。macOS 版在 nova-ime/nova-macos（鼠须管分叉），方案词库模型同套。",
    addedAt: "2026-12-06"
  },
  {
    name: "Pulse",
    url: "https://github.com/jimmgreen/pulse",
    homepage: "",
    logo: "assets/logos/pulse.png",
    category: "文件管理",
    tags: ["windows", "file-manager", "pinyin", "search"],
    status: "in-use",
    pinned: false,
    description: "Windows 文件管理器，多窗格工作区、拼音搜索、照片墙、标签别名与可预览的批量重命名。",
    notes: "从 GitHub Releases 下载安装包（Win10/11 x64，另有 Win8.1 兼容版），可启用 PulseIndex 服务实现全盘索引搜索；7z/RAR 预览需另装原生压缩包插件；内置 AI 助手（Ctrl+J）需自行配置 DeepSeek 等兼容模型服务。",
    addedAt: "2026-12-07"
  },
  {
    name: "Arke",
    url: "https://github.com/Koimsurai/Arke",
    homepage: "",
    logo: "assets/logos/arke.svg",
    category: "文件管理",
    tags: ["windows", "rust", "file-manager", "search"],
    status: "in-use",
    pinned: false,
    description: "Rust + GPUI 打造的 Windows 文件管理器，GPU 渲染不卡顿，全盘索引即时搜索。",
    notes: "安装版/便携单文件版均有 x64 与 ARM64，也可经官方 Scoop bucket 安装；搜索语法兼容 Everything，支持双窗格、Quick Look 预览、批量重命名、zip/7z/RAR 浏览、SFTP/WebDAV。exe 未代码签名，SmartScreen 首次运行会提示；仅 GitHub Releases 为官方渠道，arke-explorer.com 等仿冒站是恶意软件。",
    addedAt: "2026-12-12"
  },
  {
    name: "ego lite",
    url: "https://github.com/citrolabs/ego-lite",
    homepage: "https://lite.ego.app/",
    logo: "assets/logos/ego-lite.png",
    category: "AI 编程",
    tags: ["ai-agents", "browser", "web-automation"],
    status: "in-use",
    pinned: false,
    description: "为 AI 代理设计的浏览器：代理在隔离 Space 中并行跑网页自动化，不抢占你的标签页。",
    notes: "macOS / Windows 官网下载应用（Linux 在路线图中），或 npx skills add citrolabs/ego-lite 只装 ego-browser 技能、由代理引导装应用；首次启动可一键迁移 Chrome 登录态/Cookie/扩展/书签；Claude Code、Codex、Cursor 等代理 CLI 经 /ego-browser 调用，能力封装为 JS 函数一次执行，比 CLI 循环更快更省 token；数据本地存储，仓库代码 MIT。",
    addedAt: "2026-12-23"
  }
];
