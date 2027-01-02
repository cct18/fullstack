/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静态导出模式：pnpm build 时生成纯静态 out/ 文件夹
  output: "export",
  trailingSlash: true,
  // 静态导出没有常驻 Node 图片优化服务器，必须关闭内置图片优化
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
