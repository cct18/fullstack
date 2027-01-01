// 沿用 Stage 1 的键名：上线后同一浏览器里 Stage 1 写的文章会自动继承过来！
const STORAGE_KEY = "my_blog_posts_v1";

const DEFAULT_POSTS = [
  {
    id: "welcome",
    title: "第一篇博客：从零到全栈起航",
    content: "这是 Stage 2 的 Vite + React 版本。\n数据层已经抽离成独立 ES Module。",
    updatedAt: new Date().toLocaleDateString("zh-CN"),
  },
  {
    id: "why-react",
    title: "React 到底帮我们省了什么事？",
    content: "现在你在右侧打字，左侧列表和 localStorage 会自动同步，再也不用手动调 render() 了！",
    updatedAt: new Date().toLocaleDateString("zh-CN"),
  },
];

export function loadPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [...DEFAULT_POSTS];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_POSTS];
  } catch {
    return [...DEFAULT_POSTS];
  }
}

export function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}