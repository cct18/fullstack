"use client";

import { useEffect, useState } from "react";
import { createPost, deletePost, fetchPosts, updatePost } from "@/lib/api";

export default function BlogWorkspace() {
  // 初始必须为空数组，绝不在首次渲染直接读 localStorage（否则构建时 Node 报错）
  const [posts, setPosts] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // useEffect 铁定只在浏览器水合（Hydration）完成后运行
  useEffect(() => {
    let cancelled = false;
    fetchPosts().then((list) => {
      if (cancelled) return;
      setPosts(list);
      setActiveId(list[0]?.id ?? null);
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const activePost = posts.find((p) => p.id === activeId) ?? null;

  async function handleCreate() {
    const { newPost, posts: next } = await createPost();
    setPosts(next);
    setActiveId(newPost.id);
  }

  async function handleChange(patch) {
    if (!activeId) return;
    const next = await updatePost(activeId, patch);
    setPosts(next);
  }

  async function handleDelete(id) {
    const next = await deletePost(id);
    setPosts(next);
    if (activeId === id) {
      setActiveId(next[0]?.id ?? null);
    }
  }

  if (!loaded) {
    return (
      <main className="layout">
        <section className="editor empty">正在加载文章...</section>
      </main>
    );
  }

  return (
    <main className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>文章列表 ({posts.length})</h2>
          <button type="button" onClick={handleCreate}>
            + 新建
          </button>
        </div>

        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id}>
              <button
                type="button"
                className={`post-item ${post.id === activeId ? "active" : ""}`}
                onClick={() => setActiveId(post.id)}
              >
                <span className="post-item-title">{post.title || "未命名文章"}</span>
                <span className="post-item-date">{post.updatedAt || ""}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {!activePost ? (
        <section className="editor empty">
          <p>还没有选中的文章，点击左上角「+ 新建」开始写吧。</p>
        </section>
      ) : (
        <section className="editor">
          <input
            className="post-title-input"
            type="text"
            value={activePost.title}
            placeholder="输入文章标题..."
            onChange={(e) => handleChange({ title: e.target.value })}
          />
          <textarea
            className="post-content-input"
            value={activePost.content}
            placeholder="在这里写下你的想法或笔记..."
            onChange={(e) => handleChange({ content: e.target.value })}
          />
          <div className="actions">
            <button
              type="button"
              className="danger"
              onClick={() => handleDelete(activePost.id)}
            >
              删除文章
            </button>
            <span className="status">修改已自动保存（Stage 4 将切到 FastAPI 后端）</span>
          </div>
        </section>
      )}
    </main>
  );
}