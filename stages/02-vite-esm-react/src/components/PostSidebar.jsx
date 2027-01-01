export default function PostSidebar({ posts, activeId, onSelect, onCreate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>文章列表 ({posts.length})</h2>
        <button type="button" onClick={onCreate}>
          + 新建
        </button>
      </div>

      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            <button
              type="button"
              className={`post-item ${post.id === activeId ? "active" : ""}`}
              onClick={() => onSelect(post.id)}
            >
              <span className="post-item-title">{post.title || "未命名文章"}</span>
              <span className="post-item-date">{post.updatedAt || ""}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}