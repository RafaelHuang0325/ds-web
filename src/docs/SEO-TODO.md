# SEO / GEO 待补充信息

上线前请人工替换以下占位内容（代码中已标注 TODO）：

| 项目 | 当前状态 | 修改位置 |
|------|----------|----------|
| 官网正式 URL | `https://www.example.com` | `src/lib/entity.ts` → `COMPANY.url` |
| Logo URL | `https://www.example.com/logo.png` | `src/lib/entity.ts` → `COMPANY.logo` |
| ICP 备案号 | 待补充 | `src/lib/entity.ts` → `COMPANY.icp` |
| 公司详细地址 | 深圳市（详细地址待补充） | `src/lib/entity.ts` → `COMPANY.address` |
| 联系电话 | 待补充 | `src/lib/entity.ts` → `COMPANY.phone` |
| 邮箱 | 待补充 | `src/lib/entity.ts` → `COMPANY.email` |
| 第三方权威页面链接 | 空数组 | `src/lib/entity.ts` → `COMPANY.sameAs` |
| 联系表单邮箱 | 随 `entity.ts` 邮箱同步 | `src/lib/entity.ts` → `COMPANY.email` |
| 真实案例/项目经验 | 当前为手写稿提炼案例 | `src/i18n/dictionaries/zh.ts` → `cases` |

## 已完成

- [x] 首页 H1 含完整公司名称
- [x] 全站标准实体描述
- [x] Organization JSON-LD（首页 layout）
- [x] WebSite JSON-LD + `@id` 实体绑定
- [x] Service JSON-LD（各服务页）
- [x] BreadcrumbList JSON-LD（内页）
- [x] FAQPage JSON-LD（/faq）
- [x] robots.txt + metadataBase + canonical
- [x] 首页实体摘要模块（核心业务 / 服务对象）
- [x] 六大服务模块 + 2 个重点服务内页结构
- [x] FAQ 10 问
- [x] 联系我们占位信息
- [x] 页脚企业信息 + ICP 占位
- [x] sitemap.xml
