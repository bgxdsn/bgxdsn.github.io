/* ==========================================================================
 * 个人主页唯一配置文件 —— 只需修改本文件，全站内容自动更新
 * --------------------------------------------------------------------------
 * 使用说明：
 * 1. 每个中英双语文案写成 { zh: "中文", en: "English" }；若只改一种语言，
 *    另一种语言仍可正常显示，切换按钮会按当前语言取值。
 * 2. 头像与项目配图放在 assets/ 目录下，把 avatar / image 改成对应路径即可。
 * 3. 想放演示视频：把 media.type 改成 "video"，src 指向 .mp4，poster 指向封面图。
 * 4. 不需要的板块可以直接把对应数组改成 []，板块会自动隐藏。
 * 5. 默认语言由 lang 控制："zh" 或 "en"（访客也可在右上角手动切换）。
 * ========================================================================== */

window.SITE_DATA = {
  lang: "zh",

  /* ---------- 基本信息 ---------- */
  name: { zh: "林知行", en: "Zhixing Lin" },
  nameSub: { zh: "Zhixing Lin", en: "林知行" },
  role: {
    zh: "具身智能研究工程师 · 机器人学习",
    en: "Research Engineer · Robot Learning & Embodied AI"
  },
  pitch: {
    zh: "聚焦视觉-语言-动作模型、真机策略部署与 sim2real，把算法从数据采集一路做到真实机器人稳定执行。",
    en: "Working on vision-language-action models, real-robot policy deployment and sim2real — from data collection to reliable execution on hardware."
  },
  avatar: "assets/portrait.svg",
  email: "your.name@example.com",

  /* 联系方式：icon 可选 github / scholar / linkedin / orcid / globe / twitter */
  links: [
    { icon: "github",   label: "GitHub: your-username", url: "https://github.com/your-username" },
    { icon: "scholar",  label: "Google Scholar",        url: "https://scholar.google.com/" },
    { icon: "linkedin", label: "LinkedIn: your-name",   url: "https://www.linkedin.com/" },
    { icon: "globe",    label: "Personal Blog",         url: "https://example.com/" }
  ],

  /* 侧栏标签 */
  keywords: [
    { zh: "VLA 模型", en: "VLA Models" },
    { zh: "世界动作模型", en: "World Action Models" },
    { zh: "Sim2Real", en: "Sim2Real" },
    { zh: "长程规划", en: "Long-Horizon Planning" },
    { zh: "遥操作数据", en: "Teleoperation Data" },
    { zh: "真机部署", en: "Real-Robot Deployment" },
    { zh: "PyTorch / JAX", en: "PyTorch / JAX" }
  ],
  basicInfo: [
    { zh: "硕士 · 计算机科学", en: "M.S. · Computer Science" },
    { zh: "具身操作方向", en: "Embodied Manipulation" },
    { zh: "上海", en: "Shanghai" },
    { zh: "CET-6 / IELTS 7.0", en: "CET-6 / IELTS 7.0" }
  ],

  /* ---------- 首屏 Hero ---------- */
  hero: {
    eyebrow: { zh: "机器人学习 · 示例实验室 · 示例大学", en: "Robot Learning · Example Lab · Example University" },
    intro: {
      zh: "你好，我是林知行，一名具身智能方向的研究工程师。我关注如何让机器人从人类演示与纠错中学习，把单一技能组合成可长时间稳定运行的任务链，并在真实机械臂、灵巧手上完成验证。下面是我近期的几个代表性工作。",
      en: "I'm Zhixing Lin, a research engineer in embodied AI. I study how robots learn from human demonstrations and corrections, compose short skills into long-horizon tasks, and deploy them reliably on real arms and dexterous hands. Below are a few selected works."
    },
    /* type: "image"（图片）| "video"（视频）| "placeholder"（无素材时显示示意卡片） */
    media: {
      type: "placeholder",
      src: "",
      poster: "assets/hero-media.svg",
      captionTitle: {
        zh: "主推成果 · 一句话亮点",
        en: "Featured Work · One-Line Highlight"
      },
      captionDesc: {
        zh: "把这里换成你的代表性演示视频或项目截图：在 assets/ 放一张封面图或 .mp4，再把 type 改成 image / video 并填好 src。",
        en: "Replace this with your flagship demo video or project screenshot: drop a cover image or .mp4 into assets/, then set type to image / video and fill in src."
      }
    },
    actions: [
      { label: { zh: "查看代表项目", en: "Explore Projects" }, href: "#projects", style: "primary" },
      { label: { zh: "GitHub", en: "GitHub" }, href: "https://github.com/your-username", style: "secondary", external: true },
      { label: { zh: "英文简历", en: "English CV" }, href: "#", style: "accent" },
      { label: { zh: "中文简历", en: "中文简历" }, href: "#", style: "secondary" }
    ],
    /* 4 个关键数字 */
    metrics: [
      { value: "3",       label: { zh: "一作 / 共同一作论文", en: "First-author papers" } },
      { value: "12",      label: { zh: "已落地的真机任务", en: "Deployed real-robot tasks" } },
      { value: "94.2%",   label: { zh: "最佳任务成功率", en: "Best task success rate" } },
      { value: "32×A100", label: { zh: "模型后训练算力", en: "Post-training compute" } }
    ]
  },

  /* ---------- 精选项目 ---------- */
  projects: [
    {
      id: "project-alpha",
      title: { zh: "ChainPlanner：面向长程任务的世界动作模型规划器", en: "ChainPlanner: Long-Horizon Planning for World Action Models" },
      desc: {
        zh: "仅使用单任务示教数据合成任务链，训练一个轻量级高层规划器，在冻结的十任务底层策略上完成技能分解与切换，无需长程数据。",
        en: "Trained a lightweight high-level planner on synthetic chains of single-task episodes — no long-horizon data — to orchestrate a frozen ten-task policy with plan-once, track-steps memory."
      },
      image: "assets/project-1.svg",
      results: [
        { value: "22 / 26", label: { zh: "真机多技能任务零接管完成", en: "Multi-skill real-robot episodes, zero takeover" } },
        { value: "3 技能",   label: { zh: "仅凭最终目标自动分解", en: "Skills decomposed from goal only" } }
      ],
      links: [
        { label: "Code", url: "https://github.com/your-username" },
        { label: "arXiv", url: "https://arxiv.org/" }
      ]
    },
    {
      id: "project-beta",
      title: { zh: "Failure-Driven Flywheel：失败驱动的数据与策略迭代", en: "Failure-Driven Flywheel: Iterating Data and Policy from Failures" },
      desc: {
        zh: "把真机失败按数据、表征、执行三层归因，用统一的自动化闭环重采样与后训练，在仿真与真机评测中均取得第一。",
        en: "Attributed real-robot failures across data, representation and execution layers, then ran one automated resampling and post-training loop to rank #1 in both simulation and real-robot finals."
      },
      image: "assets/project-2.svg",
      results: [
        { value: "#1",     label: { zh: "仿真与真机双赛道第一", en: "#1 in simulation & real-robot tracks" } },
        { value: "31,256", label: { zh: "验证后的合成轨迹", en: "Verified synthetic trajectories" } }
      ],
      links: [
        { label: "Code", url: "https://github.com/your-username" },
        { label: "Video", url: "https://example.com/" }
      ]
    },
    {
      id: "project-gamma",
      title: { zh: "RSI 数字孪生：零真机示教的新任务部署", en: "RSI Digital Twin: Zero Real Demos for New Tasks" },
      desc: {
        zh: "外环用真实点云与相机标定对齐 Isaac Sim，内环由编码智能体自动写码、仿真、分析失败并修补，合成数据直接零样本部署到真机。",
        en: "An outer loop aligns Isaac Sim with real point clouds and camera calibration; an inner coding-agent loop writes, simulates, analyzes and patches task code to synthesize zero-shot deployable data."
      },
      image: "assets/project-3.svg",
      results: [
        { value: "0",     label: { zh: "新任务所需真机示教数", en: "Real demos needed for a new task" } },
        { value: "1.57 mm", label: { zh: "腕部相机残差", en: "Wrist-camera residual" } }
      ],
      links: [
        { label: "Code", url: "https://github.com/your-username" },
        { label: "Details →", url: "#project-gamma" }
      ]
    }
  ],

  /* ---------- 论文 / 发表 ---------- */
  publications: [
    {
      title: { zh: "Failure-Driven Flywheel: 一份机器人竞赛技术报告", en: "Failure-Driven Flywheel: A RoboSynChallenge Technical Report" },
      authors: "Zhixing Lin*, Ming Li, Hao Wang, Wei Chen*",
      venue: "Example Conference 2026 · Competition Track (Oral)",
      abstract: {
        zh: "第一作者。提出从策略失败出发、贯通数据与执行层的自动化迭代闭环，在仿真与真机双赛道取得第一名，并给出完整失败归因分析。",
        en: "First author. Presents an automated failure-driven loop spanning data and execution layers, achieving #1 in both simulation and real-robot tracks with a full failure breakdown."
      },
      links: [
        { label: "arXiv", url: "https://arxiv.org/" },
        { label: "Code", url: "https://github.com/your-username" }
      ]
    },
    {
      title: { zh: "ChainPlanner: 仅从目标出发的长程技能组合", en: "ChainPlanner: Composing Long-Horizon Skills from Goals Alone" },
      authors: "Zhixing Lin*, Yue Zhang, Wei Chen*",
      venue: "Example Journal / Workshop 2026",
      abstract: {
        zh: "用单任务数据合成链式训练样本，让 2B 规划器在冻结策略上完成零接管的三技能真机执行。",
        en: "Synthesizes chained training samples from single-task data so a 2B planner executes three-skill real-robot chains on a frozen policy with zero takeover."
      },
      links: [
        { label: "PDF", url: "#" },
        { label: "Project", url: "#project-alpha" }
      ]
    }
  ],

  /* ---------- 经历时间线 ---------- */
  experience: [
    {
      period: "2025.07 – 至今",
      org: "示例机器人实验室",
      orgUrl: "https://example.com/",
      role: { zh: "具身智能研究工程师", en: "Research Engineer, Embodied AI" },
      location: { zh: "上海", en: "Shanghai" },
      bullets: [
        { zh: "主导长程规划与真机评测闭环，把多技能任务零接管完成率提升至 85%。", en: "Led long-horizon planning and the real-robot evaluation loop, raising zero-takeover multi-skill success to 85%." },
        { zh: "搭建数据与策略一体化控制台，支持一键切换权重、人工接管与平板遥操作。", en: "Built a unified data-and-policy console for one-click weight switching, human takeover and tablet teleoperation." },
        { zh: "在 32×A100 上完成世界动作模型三阶段后训练，并负责推理加速与异步部署。", en: "Ran three-stage world action model post-training on 32×A100 and owned inference acceleration and async deployment." }
      ]
    },
    {
      period: "2022.09 – 2025.06",
      org: "示例大学",
      orgUrl: "https://example.com/",
      role: { zh: "计算机科学与技术 · 硕士", en: "M.S. in Computer Science & Technology" },
      location: { zh: "GPA 3.9/5 · 专业前 5%", en: "GPA 3.9/5 · Top 5%" },
      bullets: [
        { zh: "研究方向为机器人操作与模仿学习，发表一作论文 2 篇。", en: "Focused on robot manipulation and imitation learning; published two first-author papers." },
        { zh: "担任智能机器人实验室负责人，带队参加全国性竞赛并获一等奖。", en: "Led the intelligent robotics lab and won First Prize in a national competition." }
      ]
    }
  ],

  /* ---------- 技能矩阵 ---------- */
  skills: [
    {
      title: { zh: "模型与训练", en: "Models & Training" },
      desc: { zh: "VLA / 世界动作模型、模仿学习、离线 RL、LoRA 后训练", en: "VLA / world action models, imitation learning, offline RL, LoRA post-training" },
      tags: ["VLA", "World Action Model", "π0 / ACT / Diffusion Policy", "RECAP", "LoRA", "PyTorch / JAX"]
    },
    {
      title: { zh: "算力与规模", en: "Compute & Scale" },
      desc: { zh: "多机并行实验队列、分布式后训练与吞吐优化", en: "Parallel experiment queues, distributed post-training and throughput tuning" },
      tags: ["32×A100", "RTX 4090", "BF16 Inference", "vLLM"]
    },
    {
      title: { zh: "机器人与控制", en: "Robotics & Control" },
      desc: { zh: "运动学标定、轨迹规划、遥操作数据采集与安全约束", en: "Kinematic calibration, trajectory planning, teleoperation data and safety limits" },
      tags: ["Pinocchio / URDF IK", "Eye-in-hand Calibration", "LeRobot", "YOLO11s-seg", "Async Inference / RTC"]
    },
    {
      title: { zh: "工程与部署", en: "Systems & Deployment" },
      desc: { zh: "仿真-真机闭环、评测台与数据平台开发", en: "Sim-to-real loops, evaluation benches and data platforms" },
      tags: ["Isaac Sim", "ROS 2 / DDS", "Web Console", "Docker", "Python / C++"]
    }
  ],

  /* ---------- 荣誉奖项 ---------- */
  awards: [
    { badge: "🏆", year: "2026", text: { zh: "示例竞赛一等奖：仿真与真机双赛道第一 · 团队负责人", en: "Example Challenge First Prize: #1 Simulation & Real-Robot · Team Lead" } },
    { badge: "🎓", year: "2024", text: { zh: "国家奖学金（专业第一）· 连续三年人民奖学金", en: "National Scholarship (Rank #1) · Three-time People's Scholarship" } },
    { badge: "🥇", year: "2023", text: { zh: "全国智能车竞赛一等奖（队长）", en: "National Smart Car Competition, First Prize (Team Lead)" } },
    { badge: "💡", year: "2022", text: { zh: "省级大学生创新项目立项 · 嵌入式视觉系统论文", en: "Provincial Student Innovation Grant · Embedded Vision Paper" } }
  ],

  footer: {
    zh: "© 2026 林知行 · 使用静态网页构建，托管于 GitHub Pages",
    en: "© 2026 Zhixing Lin · Built as a static site, hosted on GitHub Pages"
  }
};
