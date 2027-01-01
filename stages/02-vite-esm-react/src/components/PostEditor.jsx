export default function PostEditor({ post, onChange, onDelete }) {
  if (!post) {
    return (
      <section className="editor empty">
        <p>还没有选中的文章，点击左上角「+ 新建」开始写吧。</p>
      </section>
    );
  }

  return (
    <section className="editor">
      <input
        className="post-title-input"
        type="text"
        value={post.title}
        placeholder="输入文章标题..."
        onChange={(e) => onChange({ title: e.target.value })}
      />
      <textarea
        className="post-content-input"
        value={post.content}
        placeholder="在这里写下你的想法或笔记..."
        onChange={(e) => onChange({ content: e.target.value })}
      />
      <div className="actions">
        <button type="button" className="danger" onClick={() => onDelete(post.id)}>
          删除文章
        </button>
        <span className="status">修改已自动保存到当前浏览器（localStorage）</span>
      </div>
    </section>
  );
}