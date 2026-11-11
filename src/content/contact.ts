import type { LinkId } from "./registry-types";
export const contactContent = {
  companyHeading: "BAO MINH RICE OFFICE",
  address: "123 Dinh Cong Ha Street, Dinh Cong Ward, Hoang Mai District, Hanoi, Vietnam",
  hotline: { label: "Hotline:", value: "0906325885", linkId: "phone" as LinkId },
  email: { label: "Email:", value: "bm@gaobaominh.vn", linkId: "email" as LinkId },
  messageSectionHeading: "CONTACT US",
  storeLabel: "Store locations",
  storeLinkId: "storeLocations" as LinkId,
  sendLabel: "Send message",
  demoResult: "Demo only. Nothing was sent.",
  fields: [
    { id: "name", label: "Full name", type: "text" },
    { id: "email", label: "Email", type: "email" },
    { id: "phone", label: "Phone number", type: "tel" },
    { id: "message", label: "Message", type: "textarea" },
  ],
  demoNotice: "Demo only. Nothing is sent or saved.",
} as const;
