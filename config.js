/**
 * Minho (Minho1060) 个人主页配置文件
 * 极简框架版：仅保留基本信息与页面骨架，项目和笔记留空待填。
 * 以后要新增内容，直接按注释模板填进数组并推送即可自动渲染。
 */
window.SITE_CONFIG = {
  // 1. 基础身份信息
  profile: {
    brand: "minho.dev",
    name: "Minho",
    englishName: "Minho1060",
    role: "在校学生 · AI Agent 开发者",
    status: "CS Student · AI Agent Developer",
    headline: "Hi, I'm Minho.\nAI Agent 开发者 · 在校学生。",
    bio: "计算机方向在校学生，专注 AI Agent 开发、开源工程实践与系统化学习。记录思考与代码，保持长期输出。",
    location: "China",
    email: "", // 需要公开邮箱时填入，留空则自动隐藏邮件按钮
    githubUsername: "Minho1060",
    enableLiveGitHubStars: true,
  },

  // 2. 首屏右侧基础信息卡片
  nowCard: {
    title: "PROFILE / 基本信息",
    items: [
      {
        label: "身份",
        value: "在校学生（CS / AI 方向）",
      },
      {
        label: "关注领域",
        value: "AI Agent · Open Source · Evaluation",
      },
      {
        label: "GitHub",
        value: "@Minho1060",
      },
      {
        label: "状态",
        value: "Learning in public · 持续探索与开源共建",
      },
    ],
  },

  // 3. 相关项目（已留空；做好项目后取消注释并填入，页面会自动渲染卡片与分类筛选）
  projects: [
    // {
    //   title: "项目名称",
    //   status: "开源项目",
    //   year: "2026",
    //   category: "AI Agent",
    //   summary: "一句话说明项目解决什么问题、采用什么核心思路。",
    //   highlights: "可选：核心亮点或实验指标",
    //   tags: ["Python", "AI Agent"],
    //   repo: "Minho1060/your-repo",
    //   githubUrl: "https://github.com/Minho1060/your-repo",
    //   demoUrl: "",
    // },
  ],

  // 4. 关注方向与基础能力（极简框架，可随时增删）
  skills: [
    {
      group: "AI Agent",
      description: "关注 Agent 架构、工具生态与实际落地能力。",
      items: [
        "Agent Architecture & Harness",
        "Tool Use / Plugins / Skills",
        "Context & Knowledge Systems",
        "Agent Evaluation",
      ],
    },
    {
      group: "工程与开发",
      description: "重视源码阅读与干净的工程实现。",
      items: [
        "Python / TypeScript",
        "Git / GitHub CLI (gh)",
        "Open Source Workflow (Issue / PR)",
        "Technical Writing",
      ],
    },
    {
      group: "持续探索",
      description: "保留弹性空间，随学习与项目沉淀持续更新。",
      items: [
        "Source Code Reading",
        "Learning in Public",
        "Benchmark & Experiments",
      ],
    },
  ],

  // 5. 笔记与文章（已留空；写好后按注释模板填入即可）
  writings: [
    // {
    //   date: "2026.12",
    //   title: "文章或笔记标题",
    //   tag: "Notes",
    //   url: "https://github.com/Minho1060/...",
    // },
  ],

  // 6. 关于我与时间线（极简占位）
  about: {
    paragraphs: [
      "你好，我是 Minho，一名对 AI Agent 与开源工程保持好奇的在校学生。",
      "这里用来长期沉淀我的开源项目、技术笔记与实验记录，欢迎通过 GitHub 与我交流。",
    ],
    timeline: [
      {
        period: "Now",
        title: "高校在读 · 专注 AI Agent 开发与开源实践",
        detail: "可按需在此补充学校、专业、实验室或实习经历。",
      },
    ],
  },

  // 7. 社交链接
  socials: [
    {
      name: "GitHub",
      handle: "@Minho1060",
      url: "https://github.com/Minho1060",
    },
    // {
    //   name: "X / Twitter",
    //   handle: "@your_handle",
    //   url: "https://x.com/your_handle",
    // },
    // {
    //   name: "Blog",
    //   handle: "技术博客",
    //   url: "https://...",
    // },
  ],
};
