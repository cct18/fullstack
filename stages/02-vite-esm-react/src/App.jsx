import { useEffect, useState } from "react";
import { loadPosts, savePosts } from "./storage";
import PostSidebar from "./components/PostSidebar";
import PostEditor from "./components/PostEditor";
import "./App.css";

export default function App() {
  const [posts, setPosts] = useState(() => loadPosts());
  const [activeId, setActiveId] = useState(() => posts[0]?.id ?? null);

  // 每当 posts 状态变化，自动同步到 localStorage
  useEffect(() => {
    savePosts(posts);
  }, [posts]);

  const activePost = posts.find((p) => p.id === activeId) ?? null;

  function handleCreate() {
    const newPost = {
      id: "post-" + Date.now(),
      title: "新建文章",
      content: "",
      updatedAt: new Date().toLocaleDateString("zh-CN"),
    };
    setPosts((prev) => [newPost, ...prev]);
    setActiveId(newPost.id);
  }

  function handleUpdate(patch) {
    if (!activeId) return;
    const today = new Date().toLocaleDateString("zh-CN");
    setPosts((prev) =>
      prev.map((post) =>
        post.id === activeId ? { ...post, ...patch, updatedAt: today } : post
      )
    );
  }

  function handleDelete(id) {
    setPosts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (activeId === id) {
        setActiveId(next[0]?.id ?? null);
      }
      return next;
    });
  }

  return (
    <div className="page">
      <header className="topbar">
        <h1>我的个人test博客</h1>
        <span className="badge">Stage 2 · Vite + React</span>
      </header>

      <main className="layout">
        <PostSidebar
          posts={posts}
          activeId={activeId}
          onSelect={setActiveId}
          onCreate={handleCreate}
        />
        <PostEditor
          post={activePost}
          onChange={handleUpdate}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}