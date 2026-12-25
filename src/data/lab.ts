import { links, type LinkKey } from './links';

export interface LabLink {
  label: string;
  href: string;
}

export interface LabThread {
  title: string;
  body: string;
}

export interface LabArtifact {
  title: string;
  meta: string;
  body: string;
  links: LabLink[];
}

export interface LabCopy {
  lang: 'en' | 'zh';
  description: string;
  eyebrow: string;
  heading: string;
  lede: string;
  thesisLabel: string;
  thesisTitle: string;
  thesisBody: string;
  threadsLabel: string;
  threads: LabThread[];
  artifactsLabel: string;
  artifacts: LabArtifact[];
  collaborationLabel: string;
  collaborationTitle: string;
  collaborationBody: string;
  contactLabel: string;
  contactEmail: string;
}

const link = (key: LinkKey, label: string = links[key].label): LabLink => ({
  label,
  href: links[key].href,
});

const en: LabCopy = {
  lang: 'en',
  description:
    'Tu Systems Lab is an independent research lab founded by Jason Tu, studying how autonomous coding agents debug, verify, and maintain real software over multi-day horizons.',
  eyebrow: 'Independent research lab · Columbus, Ohio',
  heading: 'Tu Systems Lab',
  lede: 'An independent research lab studying how autonomous coding agents debug, verify, and maintain real software over multi-day horizons.',
  thesisLabel: 'Thesis',
  thesisTitle: 'The bottleneck is staying correct over time.',
  thesisBody:
    'Frontier models handle isolated edits well. On long tasks they drift: invariants slip across modules, failed fixes repeat, and plausible patches pass local checks while breaking something else. Reliable autonomous engineering depends as much on verification and observability as on raw model capability.',
  threadsLabel: 'Research threads',
  threads: [
    {
      title: 'Verification-first evaluation',
      body: 'Build reproducible task suites from production repositories: real failures, deterministic checks, and long-horizon runs. A run counts only if the agent localizes the problem, makes a minimal change, and proves it did not regress anything else.',
    },
    {
      title: 'Agent observability and memory',
      body: 'Multi-day runs need a durable record of what was tried, observed, and learned. The lab works on session capture, queryable logs, file-based memory, and bridges between agents and the tools they use.',
    },
    {
      title: 'Shipped software as testbeds',
      body: 'The testbeds are real: a Rust web framework and MQTT crate, native Apple apps with App Store users, and developer tooling used every day. They supply the tasks, constraints, and failure modes that synthetic puzzles miss.',
    },
  ],
  artifactsLabel: 'Testbeds & artifacts',
  artifacts: [
    {
      title: 'hotaru & hotaru_mqtt',
      meta: 'Rust · 38 merged PRs',
      body: 'Contributions to a protocol-neutral Rust web framework and its MQTT crate, with write access since August 2026.',
      links: [link('hotaru'), link('hotaruMqtt')],
    },
    {
      title: 'Apple-platform apps',
      meta: 'App Store · in testing',
      body: 'EasyReminder, Scritto, and Sotto are on the App Store; BetterCalendar and BetterTranscribe are in daily use and testing. Native apps with real users and real release cycles.',
      links: [
        link('easyReminder', 'EasyReminder'),
        link('scritto', 'Scritto'),
        link('sotto', 'Sotto'),
        link('betterCalendarSource', 'BetterCalendar'),
      ],
    },
    {
      title: 'Agent infrastructure',
      meta: 'Open tooling · daily use',
      body: 'Three public DeepSeek Harness plugins, a file-based memory layer for coding agents synced across machines, and local dashboard tooling. The observability work draws on professional experience building agent-session infrastructure.',
      links: [
        link('dshExternalBridge'),
        link('dshComposerTweaks'),
        link('dashboardFleetKit'),
      ],
    },
    {
      title: 'Mathematical foundations',
      meta: 'arXiv:2608.18426',
      body: 'A co-authored paper in dynamical systems, and ongoing study in mathematics and data analytics at The Ohio State University. The habit carries over: state the invariant, then verify it.',
      links: [link('paper')],
    },
  ],
  collaborationLabel: 'Collaboration',
  collaborationTitle:
    'Open to research collaborations and preview access to frontier coding agents.',
  collaborationBody:
    'The lab is open to research partnerships, evaluations, and conversations with anyone working on long-horizon coding agents, verification, or agent observability. The aim is to test agents on real engineering work and turn where they fail into better evaluation.',
  contactLabel: 'Write to',
  contactEmail: 'tu.403@osu.edu',
};

const zh: LabCopy = {
  lang: 'zh',
  description:
    'Tu Systems Lab 是一家独立研究实验室，由 Jason Tu 创办，研究自主 coding agent 如何跨越多日周期，在真实软件上持续调试、验证与维护。',
  eyebrow: '独立研究实验室 · Columbus, Ohio',
  heading: 'Tu Systems Lab',
  lede: '一家独立研究实验室，研究自主 coding agent 如何跨越多日周期，在真实软件上持续调试、验证与维护。',
  thesisLabel: '核心论点',
  thesisTitle: '真正的瓶颈，是长时间工作后仍然保持正确。',
  thesisBody:
    '前沿模型擅长孤立的编辑任务，但在长程任务里会漂移：跨模块的不变量被悄悄破坏，失败的修复反复重来，看似合理的补丁通过了局部检查，却在别处引入回归。可靠的自主工程，既取决于模型能力，也取决于验证与可观测性。',
  threadsLabel: '研究议题',
  threads: [
    {
      title: '验证优先的评测',
      body: '从生产代码库构建可复现的任务集：真实故障、确定性检查与长程运行。一次运行只有同时做到定位问题、做出最小修改，并证明没有引入其他回归，才算通过。',
    },
    {
      title: 'Agent 可观测性与记忆',
      body: '跨越多日的运行需要一份持久记录：尝试过什么、观察到什么、学到了什么。实验室研究会话记录、可查询日志、文件式记忆，以及连接 agent 与其工具的桥接层。',
    },
    {
      title: '以交付软件为试验场',
      body: '试验场是真实存在的：Rust Web 框架与 MQTT crate、已有 App Store 用户的原生 Apple 应用，以及每天使用的开发者工具。它们提供合成谜题给不了的任务、约束与故障模式。',
    },
  ],
  artifactsLabel: '试验场与产出',
  artifacts: [
    {
      title: 'hotaru 与 hotaru_mqtt',
      meta: 'Rust · 38 个已合并 PR',
      body: '为协议中立的 Rust Web 框架及其 MQTT crate 贡献代码，2026 年 8 月起拥有写权限。',
      links: [link('hotaru'), link('hotaruMqtt')],
    },
    {
      title: 'Apple 平台应用',
      meta: 'App Store · 测试中',
      body: 'EasyReminder、Scritto 与 Sotto 已在 App Store 上架；BetterCalendar 与 BetterTranscribe 正在日常使用与测试中。面向真实用户和真实发布周期的原生应用。',
      links: [
        link('easyReminder', 'EasyReminder'),
        link('scritto', 'Scritto'),
        link('sotto', 'Sotto'),
        link('betterCalendarSource', 'BetterCalendar'),
      ],
    },
    {
      title: 'Agent 基础设施',
      meta: '开源工具 · 每日使用',
      body: '三个公开的 DeepSeek Harness 插件、跨机器同步的文件式 coding agent 记忆层，以及本地 dashboard 工具。可观测性方向的工作也来自职业经历中的 agent 会话基础设施。',
      links: [
        link('dshExternalBridge'),
        link('dshComposerTweaks'),
        link('dashboardFleetKit'),
      ],
    },
    {
      title: '数学基础',
      meta: 'arXiv:2608.18426',
      body: '一篇合著的动力系统论文，同时在俄亥俄州立大学学习数学与数据分析。习惯是一致的：先写清不变量，再验证它。',
      links: [link('paper')],
    },
  ],
  collaborationLabel: '合作',
  collaborationTitle: '开放研究合作，也期待前沿 coding agent 的预览访问。',
  collaborationBody:
    '实验室欢迎研究合作、评测项目，以及任何做长程 coding agent、验证或可观测性的人来交流。目标是在真实工程工作上测试 agent，并把失败转化为更好的评测。',
  contactLabel: '联系邮箱',
  contactEmail: 'tu.403@osu.edu',
};

export const labContent: Record<'en' | 'zh', LabCopy> = { en, zh };
