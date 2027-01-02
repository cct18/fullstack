import Link from "next/link";
import "./globals.css";

// Next.js 会自动把 metadata 生成为静态 HTML 里的 <title> 和 <meta>
export const metadata = {
  title: "我的个人博客（Stage 3 · Next.js）",
  description: "从零到全栈实战个人博客——Next.js 静态导出版本",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="topbar">
          <div className="topbar-left">
            <h1>我的个人博客</h1>
            <span className="badge">Stage 3 · Next.js 静态导出</span>
          </div>
          <nav className="topnav">
            <Link href="/">首页博客</Link>
            <Link href="/about">关于我</Link>
          </nav>
        </header>

        {/* 当前访问哪个路由，对应的 page.jsx 内容就会被塞进 children */}
        {children}
      </body>
    </html>
  );
}