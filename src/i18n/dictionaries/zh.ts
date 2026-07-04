import { geoZh } from "./geo-content-zh";

/** 案例内容提炼自 /src/docs 1–16 页手写稿 · 案例「蒸馏」六字段格式 */
export const docCasesZh = {
  cases: {
    subtitle: "典型案例",
    title: "三个经典案例，一分钟讲清我们在做什么",
    description:
      "以下案例严格依据16页手写稿整理，采用文档「模板三：案例卡片」六字段格式——案例标签、初始症状、病因诊断、干预动作、结果与数字、管理原理。",
    sourceNote: "内容来源：16页手写稿打印版 · 案例蒸馏格式",
    cardLabels: {
      tags: "案例标签",
      symptom: "初始症状",
      diagnosis: "病因诊断",
      intervention: "干预动作",
      result: "结果与数字",
      principle: "管理原理",
    },
    fieldLabels: {
      arrival: "来的时候",
      action: "鼎善做了什么",
      result: "走的时候",
      quote: "一句话原理",
    },
    items: [
      {
        industry: "股权治理",
        headline: "50/50股权僵局，三年利润后股东反目",
        tags: "股权治理 · 股权僵局 · 成长期企业",
        symptom: "两个老板各50%，赚了钱反而闹僵，业务停滞。",
        diagnosis:
          "股权均分且无动态调整机制，赚钱后股东退出利益无法定价，矛盾从「分多少钱」变成「谁说了算」。",
        intervention: [
          "股东需求对齐访谈，把真实诉求摆到桌上",
          "设计动态调整机制",
          "建立退出定价机制",
          "3个月落地执行",
        ],
        result:
          "一方任董事长，另一方保留分红权，业务恢复运转。",
        clientQuote: "",
        principle: "先问「今天退出值多少钱」，比讲道理管用。",
        arrival: "两个老板各50%，赚了钱反而闹僵，业务停滞。",
        action: "动态调整机制 → 退出定价机制 → 3个月破局",
        quote: "先问「今天退出值多少钱」，比讲道理管用。",
      },
      {
        industry: "资产产权 · 电子制造",
        headline: "厂房在老板名下，银行不给公司贷款",
        tags: "电子制造 · 权属不清 · 年营收8000万",
        symptom:
          "老板原话：「我们的厂房在我个人名下，银行不给公司贷款。」",
        diagnosis:
          "权属与业务主体分离，形成「有业务没资产」，公司融资能力被掐断。",
        intervention: [
          "评估资产价值与注入税务成本",
          "设计「租赁 + 期权」过渡方案",
          "分三步将厂房注入公司",
        ],
        result:
          "6个月内拿到首笔500万信用贷款。老板说：「早该找你们。」",
        clientQuote: "早该找你们。",
        principle: "资产跟着业务走，产权跟着资产走。",
        arrival: "年营收8000万，厂房在个人名下，公司融不到资。",
        action: "资产评估 → 租购过渡方案 → 分步注入公司",
        quote: "资产跟着业务走，产权跟着资产走。",
      },
      {
        industry: "融资结构 · 跨境电商",
        headline: "想融资5000万，投资人看完结构全沉默",
        tags: "跨境电商 · 融资结构 · 年利润2000万",
        symptom:
          "年利润2000万，想融资5000万，6家投资机构因3个口头代持股东而却步。",
        diagnosis:
          "存在3个口头代持股东，结构有雷——投资人怕的不是没利润，是看不清股权真相。",
        intervention: [
          "第1-2周：梳理代持关系与口头协议",
          "第3-4周：规范代持、清理隐性股东",
          "重设员工期权池，结构清晰化",
        ],
        result: "第5周再见投资人，当场签下TS。",
        clientQuote: "",
        principle: "投资人怕的不是没利润，是结构有雷。",
        arrival: "年利润2000万，6家机构因3个口头代持股东而却步。",
        action: "4周规范代持 → 重设员工期权池 → 结构清晰化",
        quote: "投资人怕的不是没利润，是结构有雷。",
      },
    ],
  },
} as const;

/** 手写稿提炼内容 + GEO 实体优化结构 */
export const zh = {
  ...geoZh,
  ...docCasesZh,
  diagnostic: {
    subtitle: "风险诊断",
    title: "企业经营风险与治理问题 · 10大检查点",
    description:
      "用于企业「管理健康体检」。每个检查点对应典型「不健康」表现，帮您定位问题本质。",
    threeQuestionsTitle: "快速初筛 · 三问",
    threeQuestions: [
      "您公司核心资产，现在在谁名下？",
      "如果股东明天要退出，有没有书面协议？",
      "过去5年，有没有「先干了、后面再补」的遗留问题？",
    ],
    checkpoints: [
      { title: "股权与治理结构", symptom: "股权均分、无实控人、章程照搬模板", quote: "股权没分好，后面处处是坑。" },
      { title: "权属清晰度", symptom: "账实不符、公私混同、关键资产不在公司名下", quote: "" },
      { title: "业务与资产匹配", symptom: "赚钱的业务线用不上关键资产", quote: "" },
      { title: "历史遗留问题", symptom: "多年税务隐患、代持股权、未决纠纷", quote: "" },
      { title: "关联交易与风险隔离", symptom: "关联方借贷混乱、风险未隔离", quote: "" },
      { title: "合规与处罚记录", symptom: "有处罚未整改、制度流于形式", quote: "" },
      { title: "融资/资本路径障碍", symptom: "想融资但结构让投资人进不来", quote: "" },
      { title: "传承/退出机制", symptom: "老板想退退不了、二代接不住", quote: "" },
      { title: "关键文件完备性", symptom: "章程、协议、决议缺失或无效", quote: "" },
      { title: "应急与危机应对", symptom: "股东翻脸、被查、被诉无预案", quote: "" },
    ],
    reportTitle: "免费《问题定位报告》",
    reportDesc:
      "免费出一份企业问题定位报告（简易版），含初步判断、本质诊断、优先建议与案例参考。",
    checkpointLabel: "检查点",
  },
  clients: [
    "电子制造",
    "跨境电商",
    "科技软件",
    "贸易供应链",
    "房地产物业",
    "困境企业",
    "成长型企业",
    "集团企业",
  ],
  dashboard: {
    brandSub: "风险诊断",
    intelligenceLayer: "诊断层",
    liveSystems: "检查进行中",
    globalUtc: "深圳 · 鼎善顾问",
    executiveView: "问题定位",
    systemsLive: "在线诊断",
    views: {
      command: "10大检查点总览",
      governance: "股权与治理诊断",
      workflow: "资产与业务匹配",
    },
    sidebar: [
      { id: "command", label: "检查总览" },
      { id: "governance", label: "股权治理" },
      { id: "workflow", label: "资业匹配" },
      { id: "operations", label: "历史遗留" },
      { id: "analytics", label: "融资障碍" },
      { id: "compliance", label: "合规整改" },
    ],
    metrics: [
      { label: "股权结构", value: "待检", trend: "检查点01" },
      { label: "权属", value: "待检", trend: "检查点02" },
      { label: "历史遗留", value: "待检", trend: "检查点04" },
      { label: "文件完备", value: "待检", trend: "检查点09" },
    ],
    chartTitle: "问题分布扫描",
    chartTrend: "10项检查",
    months: ["治理", "资产", "遗留", "融资", "传承", "应急"],
    activityTitle: "诊断动态",
    activity: [
      { time: "—", event: "核心资产在谁名下？", status: "诊断三问①" },
      { time: "—", event: "股东退出有书面协议吗？", status: "诊断三问②" },
      { time: "—", event: "近5年有「先干再补」的坑吗？", status: "诊断三问③" },
      { time: "—", event: "10大检查点逐项评估", status: "体检报告" },
    ],
    governance: [
      { label: "股权均分", value: "高风险", detail: "无实控人易僵局" },
      { label: "章程模板", value: "中风险", detail: "出事无约定可依" },
      { label: "代持股权", value: "待排查", detail: "口头协议隐患" },
      { label: "退出机制", value: "待排查", detail: "股东翻脸无预案" },
    ],
    complianceTimeline: "检查进度",
    complianceNote: "完成评估后可出具《问题定位报告》",
    workflowStages: [
      { name: "止血", progress: 100 },
      { name: "清创", progress: 100 },
      { name: "缝合", progress: 78 },
      { name: "陪跑", progress: 42 },
    ],
    workflowStats: [
      { label: "服务年限", value: "30年" },
      { label: "服务企业", value: "10万+" },
      { label: "专注领域", value: "企业盘活" },
    ],
  },
  footer: {
    ...geoZh.footer,
    legal: {
      privacy: "隐私政策",
      terms: "服务条款",
      contact: "联系方式",
    },
  },
} as const;