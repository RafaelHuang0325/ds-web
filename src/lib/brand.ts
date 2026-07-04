/** 品牌静态资源 — 与 VI 一致 */
import { assetPath } from "@/lib/asset-path";

export const BRAND = {
  /** 横版完整 Logo（含水印场景） */
  logo: assetPath("/images/logo.png"),
  /** 仅圆形 emblem，用于 Header / Footer */
  logoIcon: assetPath("/images/logo-icon.png"),
  logoAlt: "鼎善企业管理顾问",
  /** 鼎善标准金 RGB(185, 138, 45) */
  goldRgb: "185 138 45",
  goldHex: "#B98A2D",
} as const;
