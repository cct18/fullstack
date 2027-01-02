// Next.js 规定：只有带 NEXT_PUBLIC_ 前缀的环境变量才会暴露给浏览器代码
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

// 沿用 Stage 1/2 的键名，上线后浏览器里之前写的文章会自动保留
const STORAGE_KEY = "my_blog_posts_v1";

const DEFAULT_POSTS = [
  {
    id: "welcome",
    title: "第一篇博客：进入 Next.js 静态导出阶段",
    content: "这是 Stage 3 的 Next.js 版本。\n现在网页提前预渲染出了真实 HTML，且数据层已经抽成异步接口！",
    updatedAt: "2027/01/02",
  },
  {
    id: "why-async-api",
    title: "为什么现在就把本地读写写成 async 函数？",
    content: "为了给 Stage 4 接入 FastAPI 铺路！下一阶段前端组件几乎不用改，只需把 lib/api.js 里的实现换成 fetch()。",
    updatedAt: "2027/01/02",
  },
];

function readLocalPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [...DEFAULT_POSTS];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_POSTS];
  } catch {
    return [...DEFAULT_POSTS];
  }
}

function writeLocalPosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

// 以下 4 个函数全部提前设计成 async（异步），与 Stage 4 的真实网络请求契约一致
export async function fetchPosts() {
  return readLocalPosts();
}

export async function createPost() {
  const posts = readLocalPosts();
  const newPost = {
    id: "post-" + Date.now(),
    title: "新建文章",
    content: "",
    updatedAt: new Date().toLocaleDateString("zh-CN"),
  };
  const next = [newPost, ...posts];
  writeLocalPosts(next);
  return { newPost, posts: next };
}

export async function updatePost(id, patch) {
  const posts = readLocalPosts();
  const today = new Date().toLocaleDateString("zh-CN");
  const next = posts.map((post) =>
    post.id === id ? { ...post, ...patch, updatedAt: today } : post
  );
  writeLocalPosts(next);
  return next;
}

export async function deletePost(id) {
  const posts = readLocalPosts();
  const next = posts.filter((post) => post.id !== id);
  writeLocalPosts(next);
  return next;
}