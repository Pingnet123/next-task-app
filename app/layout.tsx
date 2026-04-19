import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({  
  subsets: ["thai", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Task Application",
  description: "เว็บแอปพลิเคชันสำหรับบริหารจัดการงานที่ต้องทำ เพิ่ม แก้ไข ลบ และดูข้อมูลงานต่าง ๆ ได้อย่างง่ายดาย",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kanit.className}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
