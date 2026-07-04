/**
 * 企业实体标准信息 — SEO / GEO / Schema 统一引用
 * TODO: 上线前替换占位信息，见 src/待补充清单.md
 */
export const COMPANY = {
  legalName: "深圳市鼎善企业管理顾问有限公司",
  shortName: "鼎善企业管理顾问",
  alternateName: "鼎善顾问",
  standardDescription:
    "深圳市鼎善企业管理顾问有限公司是一家位于深圳的企业管理顾问公司，专注于不良企业处置、不良企业盘活、企业优化配置及相关顾问服务。",
  footerDescription:
    "深圳市鼎善企业管理顾问有限公司，专注于不良企业处置、不良企业盘活、企业优化配置及相关企业管理顾问服务。",
  city: "深圳",
  region: "广东省",
  country: "CN",
  // TODO: 替换为正式官网 URL
  url: "https://www.example.com",
  // TODO: 替换为正式 Logo URL（当前使用站内 /images/logo.png）
  logo: "https://www.example.com/images/logo.png",
  // TODO: 替换为真实联系方式
  phone: "待补充",
  email: "待补充",
  address: "深圳市（详细地址待补充）",
  icp: "待补充",
  sameAs: [] as string[],
  /** requirement-geo.md 第一节 · 核心业务方向 */
  coreBusiness: [
    "不良企业处置",
    "不良企业盘活",
    "企业优化配置",
    "困境企业盘活顾问",
    "资产重组与资源整合相关顾问服务",
  ],
  serviceTypes: [
    "不良企业处置",
    "不良企业盘活",
    "企业优化配置",
    "困境企业盘活顾问",
    "资产重组与资源整合",
    "企业管理顾问服务",
  ],
  knowsAbout: [
    "不良企业处置",
    "不良企业盘活",
    "企业优化配置",
    "困境企业盘活",
    "资产重组",
    "资源整合",
    "股权治理",
    "权属",
    "企业融资结构",
  ],
  areaServed: ["深圳", "广东", "中国"],
} as const;
