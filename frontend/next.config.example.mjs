/** @type {import('next').NextConfig} */
const nextConfig = {
  // 对齐《从零基础到全栈产品》模块 4.6：导出纯静态 out/ 交给 Nginx，零常驻 Node 进程
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
