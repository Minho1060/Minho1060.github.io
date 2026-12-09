/**
 * Minho (Minho1060) 个人主页配置文件
 * 参考极简研究者 / 开源开发者主页风格：信息克制、重点清晰、随时可增量填充
 * 以后新增项目、文章或社媒链接，只需修改本文件并推送即可自动更新网站。
 */
window.SITE_CONFIG = {
  // 1. 基础身份信息
  profile: {
    brand: "minho.dev",
    name: "Minho",
    englishName: "Minho1060",
    role: "在校学生 · AI Agent 开发者",
    status: "Exploring Agent Harness · LLM Wiki · Eval",
    headline: "Hi, I'm Minho.\n探索 AI Agent、LLM Wiki 与评测体系。",
    bio: "在校学生，专注 AI Agent 开发与开源工程实践。目前主要围绕 Agent Harness（如 dsh、cindy 等）源码研究与插件开发、将个人学习笔记构建为 LLM Wiki，以及面向 LLM Wiki 的系统化评测方法展开探索。",
    location: "China",
    email: "", // 需要公开邮箱时填入，例如 "hi@yourdomain.com"（留空则自动隐藏邮件按钮，保护隐私）
    githubUsername: "Minho1060",
    enableLiveGitHubStars: true,
  },

  // 2. 首屏右侧“当前专注 / Now”卡片（参考 Derek Sivers / 开源大拿的 Now Page 写法）
  nowCard: {
    title: "NOW / 当前主线",
    items: [
      {
        label: "知识系统",
        value: "将个人学习笔记整理并演进为 LLM Wiki",
      },
      {
        label: "Agent Harness",
        value: "深入阅读 dsh、cindy 等源码，准备开发扩展插件",
      },
      {
        label: "评测探索",
        value: "研究 AI Agent 与 LLM Wiki 的评测基准与方法",
      },
      {
        label: "开源参与",
        value: "Learning in public · 持续参与开源社区贡献",
      },
    ],
  },

  // 3. 相关项目（已搭好分类框架，内容留空占位，做出项目后填入 title / summary / githubUrl 即可）
  projects: [
    {
      title: "LLM Wiki",
      status: "框架已预留",
      year: "TBD",
      category: "LLM Wiki",
      summary:
        "【待填充】将个人长期积累的技术与 AI 学习笔记整理为结构化、可被 LLM 持续维护与检索的 Wiki 知识库。",
      highlights: "方向：知识结构设计 · 自动更新工作流 · 检索增强",
      tags: ["LLM Wiki", "Knowledge Base", "Agent"],
      repo: "",
      githubUrl: "",
      demoUrl: "",
    },
    {
      title: "LLM Wiki Eval",
      status: "框架已预留",
      year: "TBD",
      category: "Evaluation",
      summary:
        "【待填充】面向 LLM Wiki 的评测体系与实验基准，探索如何量化评估知识组织质量、信息保真度与检索效果。",
      highlights: "方向：评测指标设计 · 自动化 Eval Pipeline · 实验对比",
      tags: ["Eval", "Benchmark", "LLM Wiki"],
      repo: "",
      githubUrl: "",
      demoUrl: "",
    },
    {
      title: "Harness Plugins (dsh / cindy)",
      status: "框架已预留",
      year: "TBD",
      category: "Agent Harness",
      summary:
        "【待填充】基于对 dsh、cindy 等 Agent Harness 架构与源码的阅读理解，开发轻量、可复用的扩展插件与工具集成。",
      highlights: "方向：源码拆解 · 插件机制 · 工具扩展",
      tags: ["Agent Harness", "dsh", "Plugins"],
      repo: "",
      githubUrl: "",
      demoUrl: "",
    },
    {
      title: "Open Source Contributions",
      status: "持续积累",
      year: "Ongoing",
      category: "Open Source",
      summary:
        "【待填充】记录参与 AI Agent / Harness 生态开源项目的 Issue 讨论、Bug 修复、文档改进与 Pull Request。",
      highlights: "方向：开源协作 · PR 记录 · 社区共建",
      tags: ["Open Source", "PR", "Community"],
      repo: "",
      githubUrl: "https://github.com/Minho1060",
      demoUrl: "",
    },
  ],

  // 4. 技术栈与关注领域（简洁克制，聚焦当前方向）
  skills: [
    {
      group: "AI Agent & Harness",
      description: "深入理解 Agent 运行时与扩展架构，而非停留在表面调 API。",
      items: [
        "Agent Harness（dsh / cindy 等）",
        "Plugin & Tool Extension",
        "Tool Use / MCP / Skills",
        "Agent Workflow & Orchestration",
      ],
    },
    {
      group: "LLM Wiki & Evaluation",
      description: "用工程化与科学评测的方法组织知识、验证效果。",
      items: [
        "LLM Wiki 架构与维护",
        "RAG & Context Engineering",
        "LLM Wiki Evaluation 设计",
        "自动化评测脚本与指标分析",
      ],
    },
    {
      group: "开源与工程基础",
      description: "坚持源码阅读、文档沉淀与公开构建（Build in Public）。",
      items: [
        "Python / TypeScript",
        "Git / GitHub CLI (gh) / PR 工作流",
        "源码阅读与架构拆解",
        "技术笔记与开源文档写作",
      ],
    },
  ],

  // 5. 笔记与文章（留好占位结构，写完直接填链接即可）
  writings: [
    {
      date: "Coming Soon",
      title: "【占位】dsh / cindy 源码阅读与 Agent Harness 架构拆解笔记",
      tag: "Harness",
      url: "",
    },
    {
      date: "Coming Soon",
      title: "【占位】从零整理我的 LLM Wiki：目录结构与工作流设计",
      tag: "LLM Wiki",
      url: "",
    },
    {
      date: "Coming Soon",
      title: "【占位】如何评测一个 LLM Wiki？评测维度与初步实验记录",
      tag: "Evaluation",
      url: "",
    },
  ],

  // 6. 关于我与时间线（保持真实克制，方便你后续按需补充学校与经历）
  about: {
    paragraphs: [
      "你好，我是 Minho，一名正在深入 AI Agent 领域的在校学生。相比只停留在概念层面，我更倾向于通过读开源源码、做实际插件、整理 LLM Wiki 以及设计评测实验来建立自己的工程直觉。",
      "这个主页是我在互联网上的长期数字花园，记录我的探索主线、开源项目与思考。所有方向都在持续迭代中，欢迎随时通过 GitHub 交流或一起参与开源项目。",
    ],
    timeline: [
      {
        period: "Now",
        title: "专注 AI Agent Harness、LLM Wiki 与评测研究",
        detail: "阅读 dsh、cindy 等项目源码，搭建个人 LLM Wiki 并探索对应评测方法。",
      },
      {
        period: "Ongoing",
        title: "高校在读 · 计算机 / AI 方向",
        detail: "【可按需补充你的学校、专业或实验室经历】",
      },
    ],
  },

  // 7. 社交与主页链接（可按需取消注释或新增）
  socials: [
    {
      name: "GitHub",
      handle: "@Minho1060",
      url: "https://github.com/Minho1060",
    },
    {
      name: "Notes Repo",
      handle: "Minho1060/Notes",
      url: "https://github.com/Minho1060/Notes",
    },
    // 有其他平台时取消注释填入链接即可：
    // {
    //   name: "X / Twitter",
    //   handle: "@your_handle",
    //   url: "https://x.com/your_handle",
    // },
    // {
    //   name: "Blog / 掘金",
    //   handle: "技术笔记",
    //   url: "https://juejin.cn",
    // },
  ],
};
