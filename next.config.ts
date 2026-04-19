import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //ตั้งค่ารูปภาพที่อนุญาตให้โหลดหรือแสดงรูปจากโดเมนที่กำหนด
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'aslxvxalzblicjtzncne.supabase.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.sau.ac.th',
        port: '',
        pathname: '/**',
      },
    ],
  },
};
 


export default nextConfig;
