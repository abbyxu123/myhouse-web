import type { ContactRecord } from "@/content/types";

export const contact: ContactRecord = {
  id: "contact",
  verified: false,
  approvedForPublic: false,
  sourceVersion: 1,
  lastReviewedAt: null,
  email: null,
  wechatQrCode: null,
  phone: null,
  note: "公开合作方式确认中。",
};
