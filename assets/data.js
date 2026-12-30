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
  name: { zh: "金海滨", en: "Jin Haibin" },
  nameSub: { zh: "Jin Haibin", en: "金海滨" },
  role: {
    zh: "AI Infra · 大模型推理系统优化",
    en: "AI Infra · LLM & VLM Inference Systems"
  },
  pitch: {
    zh: "聚焦 LLM / VLM 推理引擎的端到端性能优化：算子融合、KV Cache 量化、Prefix Cache 与 CUDA Graph，用可复现的基准数据驱动每一次改动。",
    en: "Focused on end-to-end LLM / VLM inference optimization: operator fusion, KV cache quantization, prefix caching and CUDA graphs, guided by reproducible benchmarks."
  },
  avatar: "assets/portrait.svg",
  email: "bb030710@163.com",

  /* 联系方式：icon 可选 github / scholar / linkedin / orcid / globe / wechat / phone */
  links: [
    { icon: "github", label: "GitHub: bgxdsn", url: "https://github.com/bgxdsn" },
    { icon: "wechat", label: "WeChat: yu1369450602", url: "" },
    { icon: "phone",  label: "13566955814", url: "" }
  ],

  /* 侧栏标签 */
  keywords: [
    { zh: "LLM Inference", en: "LLM Inference" },
    { zh: "vLLM V1", en: "vLLM V1" },
    { zh: "CUDA Graph", en: "CUDA Graph" },
    { zh: "Triton Kernel", en: "Triton Kernel" },
    { zh: "KV Cache 量化", en: "KV Cache Quantization" },
    { zh: "Prefix Cache", en: "Prefix Cache" },
    { zh: "算子融合", en: "Operator Fusion" },
    { zh: "PyTorch / C++ / CUDA", en: "PyTorch / C++ / CUDA" }
  ],
  basicInfo: [
    { zh: "上海交通大学 · 电子信息硕士", en: "M.S. · EIT, SJTU" },
    { zh: "AI Infra / 推理框架", en: "AI Infra / Inference" },
    { zh: "上海", en: "Shanghai" },
    { zh: "立即到岗", en: "Available immediately" }
  ],

  /* ---------- 首屏 Hero ---------- */
  hero: {
    eyebrow: { zh: "AI Infra · 大模型推理系统 · 上海交通大学", en: "AI Infra · LLM Inference Systems · SJTU" },
    intro: {
      zh: "你好，我是金海滨，上海交通大学计算机学院电子信息硕士，主攻 AI Infra 与大模型推理系统优化。曾在上海曲速超为参与 llama.cpp / GGML 计算图算子融合与 KV Cache INT4 量化，并主导 J-VLM 多模态推理引擎在单卡 H100 上的端到端优化——在相同显存预算与负载下，TTFT P50 降低 40.0%，ViT 编码次数减少 59.7%，精度偏差不超过 0.15 pp。",
      en: "I'm Jin Haibin, an M.S. student in Electronic Information at Shanghai Jiao Tong University, working on AI Infra and LLM inference systems. At Qusu Chaowei I worked on llama.cpp / GGML graph fusion and INT4 KV cache quantization, and led end-to-end optimization of the J-VLM multimodal inference engine on a single H100 — cutting TTFT P50 by 40.0% and ViT encodings by 59.7% within the same memory budget, with ≤ 0.15 pp accuracy delta."
    },
    /* type: "image"（图片）| "video"（视频）| "placeholder"（无素材时显示示意卡片） */
    media: {
      type: "placeholder",
      src: "",
      poster: "assets/hero-media.svg",
      captionTitle: {
        zh: "J-VLM · 多模态跨请求复用的 VLM 推理引擎优化",
        en: "J-VLM · End-to-End VLM Inference Optimization"
      },
      captionDesc: {
        zh: "vLLM V1 + Qwen3-VL-4B-Instruct，单卡 H100 · 相同 4 GiB KV 显存预算与 pool200 泊松负载：TTFT P50 46.38 → 27.82 ms，ViT 编码次数 −59.7%，KV Cache 容量 +93.8%，ITL 持平，POPE 9000 题精度偏差 ≤ 0.15 pp。",
        en: "vLLM V1 + Qwen3-VL-4B-Instruct on one H100 under the same 4 GiB KV budget and pool200 Poisson load: TTFT P50 46.38 → 27.82 ms, ViT encodings −59.7%, KV capacity +93.8%, flat ITL, and ≤ 0.15 pp delta on POPE-9000."
      }
    },
    actions: [
      { label: { zh: "查看代表项目", en: "Explore Projects" }, href: "#projects", style: "primary" },
      { label: { zh: "GitHub", en: "GitHub" }, href: "https://github.com/bgxdsn", style: "secondary", external: true },
      { label: { zh: "发邮件联系", en: "Get in Touch" }, href: "mailto:bb030710@163.com", style: "accent" }
    ],
    /* 4 个关键数字 */
    metrics: [
      { value: "−40.0%",  label: { zh: "TTFT P50（46.38 → 27.82 ms）", en: "TTFT P50 (46.38 → 27.82 ms)" } },
      { value: "−59.7%",  label: { zh: "ViT 视觉编码次数", en: "ViT encoding calls" } },
      { value: "56 / 56", label: { zh: "INT4 量化参数测试全通过", en: "INT4 quantization tests passed" } },
      { value: "−67.3%",  label: { zh: "BS=1 ITL（13.005 → 4.255 ms）", en: "BS=1 ITL (13.005 → 4.255 ms)" } }
    ]
  },

  /* ---------- 精选项目 ---------- */
  projects: [
    {
      id: "project-jvlm",
      title: { zh: "J-VLM：面向多模态跨请求复用的 VLM 推理引擎端到端优化", en: "J-VLM: End-to-End VLM Inference Optimization with Cross-Request Reuse" },
      desc: {
        zh: "2026.10 – 2026.12 · 面向同一组图片被不同问题反复查询的在线多模态场景（8962 图像 Token 占 Prompt 96.6%），基于 vLLM V1 与 Qwen3-VL-4B-Instruct，在单卡 H100 上从负载建模、Prefix Cache、FP8 Paged KV 到 CUDA Graph 做系统性优化。技术栈：Python、PyTorch、Triton、CUDA Graph、torch.compile、vLLM V1、Nsight Systems。",
        en: "Oct – Dec 2026 · For online multimodal workloads where the same image is queried by different prompts (8962 image tokens = 96.6% of the prompt), we systematically optimized vLLM V1 + Qwen3-VL-4B-Instruct on one H100 — from workload modeling and prefix caching to FP8 paged KV and CUDA graphs. Stack: Python, PyTorch, Triton, CUDA Graph, torch.compile, vLLM V1, Nsight Systems."
      },
      bullets: [
        { zh: "视觉边界感知 Prefix Cache：每图仅缓存最后 64 行视觉尾部 Embedding（1.25 MiB），配合引用计数与 LRU 淘汰，不改动 KV Block 哈希链；mm_600 下 ViT 编码 378 → 231，TTFT P50 −32.3%，输出与 Top-5 Logprob 与上游完全一致，变异测试 6/6 通过。", en: "Vision-boundary-aware prefix cache: keep only the last 64 rows of vision-tail embeddings per image (1.25 MiB) with refcount + LRU, preserving the KV block hash chain; ViT calls 378 → 231 on mm_600, TTFT P50 −32.3%, bit-identical outputs and Top-5 logprobs, 6/6 mutation tests passed." },
        { zh: "FP8 Paged KV 与 Triton Kernel：页内 SoA 布局、K/V/Scale 分区 16 B 对齐，单页 4096 → 2112 B（−48.44%），KV 容量 1.939×；自研支持 CUDA Graph 捕获的 Split-KV Decode 与 Prefill Tiling Kernel，分别提速 1.32–3.65× 与 5.54–6.85×，KV 重读量 −75.7%，POPE 89.74%（较 BF16 仅差 0.15 pp）。", en: "FP8 paged KV & Triton kernels: in-page SoA layout with 16 B-aligned K/V/Scale partitions, 4096 → 2112 B per block (−48.44%), 1.939× KV capacity; custom CUDA-Graph-captureable Split-KV Decode and Prefill Tiling kernels achieve 1.32–3.65× and 5.54–6.85× speedups, −75.7% KV re-reads, POPE 89.74% (0.15 pp vs BF16)." },
        { zh: "Decode CUDA Graph 与编译优化：Nsight Systems 定位 BS=1 Eager 每步发射 670.8 个 Kernel、GPU 空闲 82.7% 的 CPU 发射瓶颈；评测 5 种 Graph 模式后选用 FULL_AND_PIECEWISE，BS=1 ITL 13.005 → 4.255 ms（−67.3%），并追踪修复 fuse_attn_quant 静默降级导致 ITL 劣化 35.7% 的配置冲突。", en: "Decode CUDA graphs & compile tuning: Nsight profiling exposed a CPU launch bottleneck (670.8 kernels/step, 82.7% GPU idle at BS=1); choosing FULL_AND_PIECEWISE among 5 graph modes cut BS=1 ITL 13.005 → 4.255 ms (−67.3%), and traced a silent fuse_attn_quant fallback that degraded ITL by 35.7%." },
        { zh: "Encoder Cache 与前端预处理：解耦缓存总容量与单输入 Token 上限；pool200 下 ViT 编码 427 → 219（−48.7%），TTFT P50 −17.1%；热点图片跳过 JPEG 解码、其余 8 线程并行预解码，Render 9.1 → 4.0 ms，mm_600 下 TTFT P50 再降 18%–21%。", en: "Encoder cache & preprocessing: decoupled total cache capacity from per-input token limits, cutting ViT calls 427 → 219 (−48.7%) and TTFT P50 −17.1% on pool200; skipped JPEG decoding for cached hotspots and 8-thread pre-decoded the rest, Render 9.1 → 4.0 ms and a further 18%–21% TTFT P50 reduction on mm_600." }
      ],
      image: "assets/project-1.svg",
      results: [
        { value: "−40.0%", label: { zh: "TTFT P50 · 46.38 → 27.82 ms，ITL 持平", en: "TTFT P50 · 46.38 → 27.82 ms, flat ITL" } },
        { value: "+93.8%", label: { zh: "KV Cache 容量 · ViT 编码 −59.7%", en: "KV cache capacity · ViT calls −59.7%" } }
      ],
      links: [
        { label: "Code", url: "https://github.com/bgxdsn/J-VLM" },
        { label: "GitHub", url: "https://github.com/bgxdsn" }
      ]
    },
    {
      id: "project-graph-fusion",
      title: { zh: "LLM 推理计算图优化：Pattern Matching 算子融合（llama.cpp / GGML）", en: "LLM Inference Graph Optimization: Pattern-Matching Operator Fusion (llama.cpp / GGML)" },
      desc: {
        zh: "2026.10 – 2026.12 · 上海曲速超为技术有限公司实习。基于 llama.cpp / GGML 开发 Pattern Matching 算子融合 Pass，将 Attention、FFN 等子图融合为 LLM Block，覆盖 7 类融合模块；针对 Flash Attention 引入后计算图结构变化导致融合匹配失败的问题，新增专用匹配逻辑与融合路径分流，修复 Q8_0 KV Cache 场景下 ROPE 算子不支持问题，并在 CModel 完成验证。",
        en: "Oct – Dec 2026 · Internship at Qusu Chaowei Technology. Built a pattern-matching operator fusion pass on llama.cpp / GGML that merges Attention, FFN and other subgraphs into LLM Blocks across 7 fusion patterns; added dedicated matching logic and path dispatch after Flash Attention changed graph structure, fixed unsupported ROPE under Q8_0 KV cache, and verified on CModel."
      },
      image: "assets/project-2.svg",
      results: [
        { value: "7 类", label: { zh: "融合模块（Attention / FFN → LLM Block）", en: "Fusion patterns (Attention / FFN → LLM Block)" } },
        { value: "CModel", label: { zh: "Flash Attention + Q8_0 ROPE 修复验证通过", en: "Flash Attention + Q8_0 ROPE fix verified" } }
      ],
      links: []
    },
    {
      id: "project-int4-kv",
      title: { zh: "KV Cache INT4 量化优化：OpenCL 分组 Q4_0 Kernel", en: "INT4 KV Cache Quantization: Grouped Q4_0 OpenCL Kernel" },
      desc: {
        zh: "2026.10 – 2026.12 · 基于 OpenCL 实现 Attention FC Kernel 中 K/V 分组 Q4_0 量化，按 32 通道分组完成 AbsMax Scale 计算、INT4 量化及双值打包，实现 FP16 与 INT4 双路数据输出；设计编译期开关 enable_kv_quant，兼容原有 FP16 执行路径与低比特量化路径。",
        en: "Oct – Dec 2026 · Implemented grouped Q4_0 K/V quantization in the Attention FC kernel with OpenCL: per-32-channel AbsMax scale, INT4 quantization and pair packing, emitting both FP16 and INT4 outputs; added a compile-time enable_kv_quant switch to preserve the original FP16 path."
      },
      image: "assets/project-3.svg",
      results: [
        { value: "56 / 56", label: { zh: "参数组合全量测试通过", en: "Parameter configurations passed" } },
        { value: "0.0011%", label: { zh: "量化数据边界舍入差异率 · 114,240 Scale 零误差", en: "Boundary rounding diff · 114,240 scales exact" } }
      ],
      links: []
    }
  ],

  /* ---------- 论文 / 发表（简历未包含，留空自动隐藏） ---------- */
  publications: [],

  /* ---------- 经历时间线 ---------- */
  experience: [
    {
      period: "2026.10 – 2026.12",
      org: "上海曲速超为技术有限公司",
      orgUrl: "",
      role: { zh: "AI Infra / 推理框架实习生", en: "AI Infra / Inference Framework Intern" },
      location: { zh: "上海", en: "Shanghai" },
      bullets: [
        { zh: "LLM 推理计算图优化：基于 llama.cpp / GGML 开发 Pattern Matching 算子融合 Pass，覆盖 7 类融合模块；适配 Flash Attention 后的图结构变化，修复 Q8_0 KV Cache 下 ROPE 算子支持问题并在 CModel 完成验证。", en: "LLM graph optimization: built a pattern-matching fusion pass on llama.cpp / GGML covering 7 fusion patterns; handled post-Flash-Attention graph changes and fixed ROPE support under Q8_0 KV cache, verified on CModel." },
        { zh: "KV Cache INT4 量化：基于 OpenCL 实现 32 通道分组 Q4_0 量化与双值打包，FP16 / INT4 双路输出并加入 enable_kv_quant 编译期开关；56/56 参数测试通过，114,240 个 Scale 零误差，1,827,840 字节量化数据仅 21 字节边界舍入差异（0.0011%）。", en: "INT4 KV quantization: OpenCL grouped Q4_0 with per-32-channel scales, pair packing, dual FP16/INT4 outputs and a compile-time switch; 56/56 tests passed, 114,240 scales exact, only 21 of 1,827,840 bytes differ by boundary rounding (0.0011%)." }
      ]
    },
    {
      period: "2026.09 – 2028.06",
      org: "上海交通大学",
      orgUrl: "https://www.sjtu.edu.cn/",
      role: { zh: "计算机学院 · 电子信息 · 硕士", en: "School of Computer Science · Electronic Information · M.S." },
      location: { zh: "AI Infra / 大模型推理系统", en: "AI Infra / LLM Inference Systems" },
      bullets: [
        { zh: "研究方向聚焦大模型与多模态推理引擎优化、GPU Kernel 开发与系统性能分析。", en: "Research focuses on LLM and multimodal inference engine optimization, GPU kernel development and systems profiling." }
      ]
    },
    {
      period: "2021.09 – 2025.06",
      org: "黑龙江八一农垦大学",
      orgUrl: "",
      role: { zh: "理学院 · 信息与计算科学 · 学士", en: "College of Science · Information & Computing Science · B.S." },
      location: "",
      bullets: []
    }
  ],

  /* ---------- 技能矩阵 ---------- */
  skills: [
    {
      title: { zh: "编程语言与工具", en: "Languages & Tooling" },
      desc: { zh: "具备 Python、C++、CUDA 编程基础，熟悉推理框架与性能分析工具链", en: "Python, C++ and CUDA programming; familiar with inference frameworks and profiling tools" },
      tags: ["Python", "C++", "CUDA", "PyTorch", "Triton", "torch.compile", "Nsight Systems", "vLLM V1", "llama.cpp / GGML", "OpenCL"]
    },
    {
      title: { zh: "大模型推理系统", en: "LLM Inference Systems" },
      desc: { zh: "熟悉推理引擎核心机制与低比特量化实现", en: "Core inference engine mechanisms and low-bit quantization implementations" },
      tags: ["Prefix Cache", "PagedAttention", "KV Cache 量化（INT4 / FP8）", "CUDA Graph", "算子融合", "计算图优化", "Encoder Cache"]
    },
    {
      title: { zh: "多模态模型与评估", en: "Multimodal Models & Evaluation" },
      desc: { zh: "熟悉视觉语言模型结构、视觉编码与多模态负载指标分析", en: "Vision-language models, visual encoding and multimodal workload metrics" },
      tags: ["Qwen3-VL-4B-Instruct", "ViT 视觉编码", "多模态 Prompt 处理", "TTFT", "ITL", "POPE 准确率"]
    },
    {
      title: { zh: "性能建模与验证", en: "Benchmarking & Correctness" },
      desc: { zh: "从负载建模到瓶颈定位、精度一致性验证的完整闭环", en: "End-to-end loop from workload modeling to bottleneck analysis and correctness checks" },
      tags: ["开环泊松压测", "Token / 显存统计", "CUDA Graph 模式评测", "变异测试", "精度一致性对比"]
    }
  ],

  /* ---------- 荣誉奖项 ---------- */
  awards: [
    { badge: "🏅", year: "2023.06", text: { zh: "第十四届蓝桥杯全国总决赛三等奖", en: "14th Blue Bridge Cup National Finals, Third Prize" } },
    { badge: "🥇", year: "2023.04", text: { zh: "第十四届蓝桥杯省级一等奖", en: "14th Blue Bridge Cup Provincial First Prize" } },
    { badge: "🥇", year: "2024.12", text: { zh: "第十六届全国大学生数学竞赛省级一等奖", en: "16th National College Mathematics Competition, Provincial First Prize" } },
    { badge: "🏆", year: "2023.09", text: { zh: "东北三省数学建模联赛一等奖", en: "Northeast China Mathematical Modeling League, First Prize" } }
  ],

  footer: {
    zh: "© 2026 金海滨 · 静态站点，托管于 GitHub Pages",
    en: "© 2026 Jin Haibin · Static site hosted on GitHub Pages"
  }
};
