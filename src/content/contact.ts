import type { LinkId } from "./registry-types";
export const contactContent = {
  companyHeading: "BAO MINH COMPANY",
  address: "123 Pho Dinh Cong Ha, Dinh COng Ward, Hoang Mai District, Hanoi, Vietnam",
  hotline: { label: "Hotline:", value: "(+84) 906 325 885", linkId: "phone" as LinkId },
  email: { label: "Email:", value: "bm@gaobaominh.vn", linkId: "email" as LinkId },
  messageSectionHeading: "CONTACT US",
  fields: [
    { id: "name", label: "Full name", type: "text" },
    { id: "email", label: "Email", type: "email" },
    { id: "phone", label: "Phone number", type: "tel" },
    { id: "message", label: "Message", type: "textarea" },
  ],
  demoNotice: "Demo only. Nothing is sent or saved.",
} as const;
