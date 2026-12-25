import type { Dictionary } from './en';

const ja: Dictionary = {
  site: {
    description:
      'Tu Systems Lab — 自律型コーディングエージェントが数日がかりで実際のソフトウェアをデバッグ・検証・保守する方法を研究する独立研究ラボ。',
  },
  a11y: {
    skip: '本文へスキップ',
    primaryNav: 'メインナビゲーション',
    language: '言語',
  },
  nav: {
    home: 'ホーム',
    lab: 'ラボ',
    work: '制作物',
    notes: 'ノート',
    now: '近況',
    about: 'プロフィール',
  },
  lines: {
    research: '研究',
    openSource: 'オープンソース',
    apps: 'アプリ',
    tools: 'エージェント用ツール',
  },
  common: {
    updated: '{date} 更新',
    englishOnly: 'このページは英語版のみです。',
  },
  home: {
    nowLink: 'いま取り組んでいること',
    allWork: 'すべての制作物',
    allNotes: 'すべてのノート',
  },
  work: {
    title: '制作物',
    description:
      'Jason Tu の研究、オープンソースへの貢献、アプリ、エージェント用ツール。',
    lede: 'これまでに作ったもののうち、見せる価値があるものを四つの系統に分けています。研究、オープンソース、アプリ、そして AI エージェントと働くためのツールです。',
  },
  notes: {
    title: 'ノート',
    description: 'Jason Tu による、数学・ソフトウェア・仕事の進め方についてのノート。',
    lede: '長いものも短いものも。数学、ソフトウェア、そして自分の仕事のやり方について。',
    emptyLabel: 'まだノートはありません',
    emptyTitle: 'ノートはここに置きます。',
    emptyBody: 'まだ何も公開していません。最初のノートはこのアドレスに掲載されます。',
    emptyCode: 'それまでの間、コードは [](github) にあります。',
  },
  now: {
    title: '近況',
    description: 'Jason Tu がいま取り組んでいること。',
  },
  about: {
    title: 'プロフィール',
    description: 'Jason Tu がどんな人で、ほかにどこで見つかるか。',
    elsewhere: 'リンク',
    developerPage: 'App Store デベロッパページ',
  },
  footer: {
    privacy: 'Cookie は使用していません。アクセスは匿名で集計しています。',
  },
  notFound: {
    title: 'ページが見つかりません',
    description:
      'お探しのページはありません。ホーム、制作物、ノートからご覧ください。',
    eyebrow: 'エラー 404',
    heading: 'このページはありません。',
    body: 'アドレスが変更されたか、もともと公開されていないページです。ホームに現在の内容をまとめています。',
  },
};

export default ja;
