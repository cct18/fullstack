import Link from "next/link";

export const metadata = {
  title: "关于我 · 我的个人博客",
};

export default function AboutPage() {
  return (
    <main className="about-wrap">
      <article className="about-card">
        <h2>关于这个博客</h2>
        <p>
          这是一个从零起步的全栈实战项目，正在按阶段从原生网页演进到
          Next.js + FastAPI + SQLite/PostgreSQL + Nginx + HTTPS。
        </p>
        <h3>本页的特别之处（Stage 3 知识点）</h3>
        <ul>
          <li>本页面没有写 <code>&quot;use client&quot;</code>，是纯 Server Component。</li>
          <li>
            运行 <code>pnpm build</code> 时，Next.js 会把它提前渲染成带完整中文文字的{" "}
            <code>out/about.html</code>。
          </li>
          <li>
            你可以在浏览器右键「查看网页源代码」，亲眼验证文字已经直接写在原始 HTML 里了！
          </li>
        </ul>
        <p className="back-link">
          <Link href="/">← 返回首页写文章</Link>
        </p>
      </article>
    </main>
  );
}