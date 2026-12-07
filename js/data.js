/* ============================================================
   个人博客 - 数据文件
   你只需要修改这个文件，就能更新博客内容 ✨
   ============================================================ */

// ---------- 学习日志 ----------
// 每条记录：date 日期 / title 标题 / category 分类 / content 内容（支持 HTML）
const learningLogs = [
  {
    date: "2026-12-07",
    title: "AIQMS · 固定目录，复测两案",
    category: "编程",
    content: `
      隔离环境复测两份软件研究报告。两案完成取证、写作与校验，校验阶段未再整篇重写，正文与轨迹已归档。
      <ul>
        <li>相比上一轮同两案，总输入减少 22.1%，校验及收尾请求从 55 次降到 28 次。</li>
        <li>独立复核仍发现章节对应和原件核对问题。正式环境未切换。</li>
      </ul>
    `
  },
  {
    date: "2026-12-04",
    title: "AIQMS · 核对经验检索",
    category: "编程",
    content: `
      核对了经验检索的两种运行方式，确认现有说明与实验实际行为不一致。
      <ul>
        <li>检索组件已同步至仓库版本，文件一致性已核验；此次未验证检索行为是否改变。</li>
      </ul>
    `
  },
  {
    date: "2026-12-02",
    title: "AIQMS · 欧盟单文档跑通",
    category: "编程",
    content: `
      跑通一个欧盟软件验证合成案例，基线与两套候选共 3 份报告均完成校验、独立评测和归档，最终保留基线。
      <ul>
        <li>本地 macOS 工作台验证了 35 个批次的读取，以及审阅决定和中欧候选的保存与回看。</li>
        <li>整理了 20 个中国案例和 24 个欧盟案例。单文档迭代新版已推送，58 项相关回归检查通过。</li>
      </ul>
    `
  },
  {
    date: "2026-12-01",
    title: "AIQMS · 复用基线，合并分页",
    category: "编程",
    content: `
      单文档迭代新版已推送，支持复用基线和批量分页。物理与机械性能报告完成两轮候选对照，共归档 20 份终稿。
      <ul>
        <li>软件报告单案复用基线，两套候选均跑通；相比三组全部重跑，新增输入少 25.1%。</li>
        <li>同案单独复测批量分页，分页请求从 35 次减到 10 次，实际读取页次从 35 减到 32，全程输入少 29.9%。</li>
      </ul>
    `
  },
  {
    date: "2026-11-30",
    title: "AIQMS · 双方案实测与缓存复盘",
    category: "编程",
    content: `
      完成 5 个软件报告案例的共同基线与两套候选方案对照，15 次实验全部完成并归档。
      <ul>
        <li>另完成一份软件研究报告，最终稿通过三组交付校验。</li>
        <li>该次运行中，9 次请求占未命中缓存输入的 65%；与历史运行相比，校验阶段贡献了约 59% 的新增未命中输入。</li>
      </ul>
    `
  },
  {
    date: "2026-11-27",
    title: "AIQMS · 统一评测口径",
    category: "编程",
    content: `
      修正并发布 20 套合成测试资料。完成软件研究报告基线测试，生成并归档 5 份物理与机械性能测试报告。
      <ul>
        <li>整理 184 条逐项审阅记录，核对 11 项“不适用”判定，其中 2 项理由与原始资料不一致。</li>
        <li>软件研究报告的自动评分与独立复评已采用同一套判定口径。</li>
      </ul>
    `
  },
  {
    date: "2026-11-26",
    title: "AIQMS · 锁定申报目录",
    category: "编程",
    content: `
      锁定申报目录后，同一测试案例两次复跑均在原目录内结束，未跨目录生成。
      <ul>
        <li>本机正式接口另完成并归档 3 案：1 案成稿但误选目录，2 案按规则跳过。</li>
        <li>完成本地 MCP 直跑对照。单文档迭代工具已打包推送至独立分支，验证了随包资源还原与 20 个合成案例的识别。</li>
      </ul>
    `
  },
  {
    date: "2026-11-25",
    title: "AIQMS · 批量评测与 Hearthly 改版",
    category: "编程",
    content: `
      归档 5 个软件评测案例（2 例无需报告）和 10 份生物相容性测试报告的独立评测，后者 2 案误选目录。追溯发现，「跳过」仅结束当前条目，未阻止换目录后继续生成。
      <ul>
        <li>软件报告复测逐章保存、收尾更新待办；单份复测登记 21 项核验，正文写入无失败。生物相容性批次输入缓存命中率 91.72%。</li>
        <li>Hearthly 本地版重做产品展示与三时段客厅，更新双语问答和结尾惊吓效果，验证桌面和窄屏下的触发与复位。</li>
      </ul>
    `
  },
  {
    date: "2026-11-24",
    title: "AIQMS · 让缓存稳下来",
    category: "编程",
    content: `
      将实时进度从固定提示移到最新工具回执末尾，保留可复用的输入前缀。
      <ul>
        <li>单份报告复测中，输入缓存命中率从 64.2% 升至 92.7%，未命中输入减少 77.6%，明显掉点从 14 次降至 0 次。</li>
        <li>最终版合成资料复跑了 5 份报告并归档；本地重新部署后，6 个服务已就绪，监控与全站前端接入仍待补齐。</li>
        <li>补充了独立评测规则。</li>
      </ul>
    `
  },
  {
    date: "2026-11-23",
    title: "AIQMS · 批量评测与资料核查",
    category: "编程",
    content: `
      新增批量评测流程，完成并归档五份软件研究报告的复评。
      <ul>
        <li>核查并修订了 20 套合成测试资料，最终版已通过文件级一致性检查，尚未用它复跑报告。</li>
        <li>同日完成两篇评分研究的中文译稿。</li>
      </ul>
    `
  },
  {
    date: "2026-11-20",
    title: "AIQMS · 逐点评分与问题追溯",
    category: "编程",
    content: `
      实验工作台更新至 2.4.8，可查看 35 份通用和 14 份专项评分表。
      <ul>
        <li>三份软件研究报告完成逐点评分并归档，40 个扣分项均追溯到对应的取证、写作或校验环节。</li>
        <li>第四份报告已生成，但评分尚未完成。</li>
      </ul>
    `
  },
  {
    date: "2026-11-19",
    title: "AIQMS · 让评测结果有迹可循",
    category: "编程",
    content: `
      测试评分可以自动录入，五个环境的十项测试结果已归档。
      <ul>
        <li>完成一轮逐项复测，明确了仍需补齐的证据，以及文档中还没对齐的地方。</li>
      </ul>
    `
  },
  {
    date: "2026-11-18",
    title: "AIQMS · 检索升级与评测归档",
    category: "编程",
    content: `
      经验库检索与新版评分规则已接入正式评测。
      <ul>
        <li>软件报告与生物相容性报告的生成结果及评分均已归档。</li>
        <li>生物相容性报告暂评 <strong>70.50 分</strong>，较上一轮高 7.25 分，评分覆盖率为 90%。</li>
        <li>软件报告已生成，尚未通过结案校验；部分证据与模板仍待复核。</li>
      </ul>
    `
  },
  {
    date: "2026-11-17",
    title: "AIQMS · 版本更新与评测进展",
    category: "编程",
    content: `
      实验版本管理工具更新至 <strong>2.4.6</strong>，macOS 与 Windows 安装包已上传。
      <ul>
        <li>新增网页依据评分、基础项通过门槛及逐项评分细则，补齐历史实验评分明细。</li>
        <li>单文档生成复测完成并归档，部分证据与模板仍待核验。</li>
        <li>经验库页面完成审查，待修复问题已明确。</li>
      </ul>
    `
  },
  {
    date: "2026-11-12",
    title: "AIQMS · 全量文档复测",
    category: "编程",
    content: `
      复测覆盖 17 类文档，生成结果与独立评分已归档，并明确了仍需统一的文档口径。
    `
  },
  {
    date: "2026-11-05",
    title: "AIQMS · 逐章写作验证",
    category: "编程",
    content: `
      已补齐写作记录，确认部分文档可逐章写入。完整流程仍待验证。
    `
  },
  {
    date: "2026-11-04",
    title: "AIQMS · 阶段成果归档",
    category: "编程",
    content: `
      申报分步接口和经验库单入口改造已纳入同一版本基线，阶段性改动总账已归档。
    `
  },
  {
    date: "2026-11-03",
    title: "AIQMS · 语料盘点",
    category: "编程",
    content: `
      语料总览和中国、美国、欧盟分报告已完成，文件清单、重复项和 PDF 检查结果已归档。
    `
  },
  {
    date: "2026-10-30",
    title: "AIQMS · 项目导读成稿",
    category: "编程",
    content: `
      后端、MCP、服务、桌面端与工程五部分导读已完成，记录了主要模块及协作边界。
    `
  },
  {
    date: "2026-10-28",
    title: "AIQMS · 分步写作接口",
    category: "编程",
    content: `
      中国申报工具新增待办、取证、写作和校验接口，并补齐配置检查和契约测试。实际运行验收尚未完成。
    `
  },
  {
    date: "2026-10-26",
    title: "AIQMS · 经验库评测",
    category: "编程",
    content: `
      经验库完成 20 个问题的评测，逐项命中结果已汇总。文档写作耗时分析和长期记忆评测报告已归档。
    `
  },
  {
    date: "2026-10-23",
    title: "AIQMS · 提示词与工具治理",
    category: "编程",
    content: `
      提示词审计已完成，工具职责与调用边界已明确。经验库统一为单一入口，中国与欧盟申报配置已调整，当时尚未统一发布。
    `
  },
  {
    date: "2026-10-20",
    title: "AIQMS · 质量体系工具迁移",
    category: "编程",
    content: `
      QMS Builder 已从技能包迁为可调用的 MCP 服务，保留原有模板和协议。基础契约检查已通过，部分运行环节仍待验收。
    `
  },
  {
    date: "2026-10-08",
    title: "搭建个人博客页面",
    category: "编程",
    content: `
      用原生 HTML + CSS + JS 从零搭建了一个现代化的个人博客主页，重点：
      <ul>
        <li>flex / grid 响应式布局</li>
        <li>CSS 变量管理主题色</li>
        <li>使用 JS 动态渲染数据，方便后续扩展</li>
      </ul>
    `
  },
  {
    date: "2026-10-07",
    title: "复习 federated learning 基础",
    category: "读书笔记",
    content: `
      阅读了《Communication-Efficient Learning of Deep Networks from Decentralized Data》
      (McMahan et al., 2017) 的前两章，重新梳理了 FedAvg 算法流程与 non-IID 问题。
    `
  },
  {
    date: "2026-10-05",
    title: "LeetCode 每日一题：动态规划",
    category: "算法",
    content: `
      完成了「零钱兑换」问题的两种解法：
      <ul>
        <li>自顶向下记忆化搜索</li>
        <li>自底向上动态规划</li>
      </ul>
      对比了时间复杂度，理解了 DP 中"状态定义"的核心地位。
    `
  },
  {
    date: "2026-10-03",
    title: "VS Code 效率插件整理",
    category: "工具",
    content: `
      整理了平时高频使用的 VS Code 插件清单，包括 GitLens、Error Lens、
      REST Client 等，并为 Python/前端分别配了一套 settings。
    `
  },
  {
    date: "2026-09-30",
    title: "完成贪吃蛇小游戏",
    category: "编程",
    content: `
      用 HTML5 Canvas + JavaScript 实现了经典贪吃蛇，支持：
      <ul>
        <li>键盘方向控制</li>
        <li>难度等级（速度切换）</li>
        <li>最高分 localStorage 持久化</li>
      </ul>
    `
  },
  {
    date: "2026-09-28",
    title: "Git 工作流再梳理",
    category: "工具",
    content: `
      总结了适合小团队的 Git 工作流：main + develop + feature 分支模型，
      配合 PR Code Review，记录了常见冲突处理方式。
    `
  },
  {
    date: "2026-09-25",
    title: "GAN 入门笔记",
    category: "读书笔记",
    content: `
      观看了李沐老师的 GAN 讲解并跟着手写了一个简单的 DCGAN，
      对"生成器/判别器博弈"有了更直观的理解。
    `
  }
];

// ---------- GitHub 项目 ----------
// langColor 参考： https://github.com/ozh/github-colors
const projects = [
  {
    name: "datamining-searching_engine",
    desc: "数据挖掘团队项目，负责搜索引擎的构建以及 NLP 文本分析部分。",
    lang: "Python", langColor: "#3572A5",
    stars: 1, forks: 0,
    url: "https://github.com/ilemion/datamining-searching_engine", demo: null
  },
  {
    name: "trajectory-fl",
    desc: "软件工程专业实训团队项目（BIT-SmallTerm2026），联邦学习原型框架。",
    lang: "Python", langColor: "#3572A5",
    stars: 1, forks: 0,
    url: "https://github.com/ilemion/trajectory-fl", demo: null
  },
  {
    name: "iteration-plan",
    desc: "记录大作业三的迭代计划（仓库名为 “-”）。",
    lang: "HTML", langColor: "#e34c26",
    stars: 1, forks: 0,
    url: "https://github.com/ilemion/-", demo: null
  }
];

// ---------- 个人游戏 ----------
// 添加方式示例：
// {
//   name: "游戏名称",
//   desc: "一句话介绍",
//   url: "试玩链接（可为空）", source: "源码链接（可为空）"
// }
const games = [
  {
    name: "Call of Majesty · 王权的呼唤",
    desc: "基于亚瑟王传说的探索解谜 RPG。你扮演失忆的尤瑟王之子亚瑟，在梅林指引下探索三个风格各异的箱庭世界，通过解谜、战斗与 NPC 任务收集王权碎片、找回力量与记忆，最终拔出石中剑，成为命定之王。",
    url: "", source: ""
  }
];
