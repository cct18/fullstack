const STORAGE_KEY = "my_blog_posts_v1";

const DEFAULT_POSTS = [
  {
    id: "welcome",
    title: "第一篇博客：从零到全栈起航",
    content: "这是 Stage 1 的原生 HTML/CSS/JS 版本。\n数据目前暂存在当前浏览器的 localStorage 中。",
    updatedAt: new Date().toLocaleDateString("zh-CN"),
  },
  {
    id: "why-backend",
    title: "为什么后面需要后端和数据库？",
    content: "试试在电脑上新建一篇文章，再用手机打开同一个网址。\n你会发现手机上看不到——这就是 localStorage 的局限！",
    updatedAt: new Date().toLocaleDateString("zh-CN"),
  },
];

// DOM 引用
const postListEl = document.getElementById("post-list");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const newPostBtn = document.getElementById("new-post-btn");
const saveBtn = document.getElementById("save-btn");
const deleteBtn = document.getElementById("delete-btn");
const statusMsg = document.getElementById("status-msg");

// 状态
let posts = loadPosts();
let activeId = posts[0]?.id ?? null;

function loadPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [...DEFAULT_POSTS];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_POSTS];
  } catch {
    return [...DEFAULT_POSTS];
  }
}

function persistPosts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function setStatus(text) {
  statusMsg.textContent = text;
}

function renderList() {
  postListEl.innerHTML = "";
  for (const post of posts) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "post-item" + (post.id === activeId ? " active" : "");

    const titleSpan = document.createElement("span");
    titleSpan.className = "post-item-title";
    titleSpan.textContent = post.title || "未命名文章";

    const dateSpan = document.createElement("span");
    dateSpan.className = "post-item-date";
    dateSpan.textContent = post.updatedAt || "";

    btn.append(titleSpan, dateSpan);
    btn.addEventListener("click", () => {
      activeId = post.id;
      render();
      setStatus("");
    });

    li.appendChild(btn);
    postListEl.appendChild(li);
  }
}

function renderEditor() {
  const current = posts.find((p) => p.id === activeId);
  if (!current) {
    titleInput.value = "";
    contentInput.value = "";
    return;
  }
  titleInput.value = current.title;
  contentInput.value = current.content;
}

function render() {
  renderList();
  renderEditor();
}

newPostBtn.addEventListener("click", () => {
  const id = "post-" + Date.now();
  posts.unshift({
    id,
    title: "新建文章",
    content: "",
    updatedAt: new Date().toLocaleDateString("zh-CN"),
  });
  activeId = id;
  persistPosts();
  render();
  titleInput.focus();
  titleInput.select();
  setStatus("已新建，记得保存");
});

saveBtn.addEventListener("click", () => {
  const current = posts.find((p) => p.id === activeId);
  if (!current) {
    setStatus("请先新建一篇文章");
    return;
  }
  current.title = titleInput.value.trim() || "未命名文章";
  current.content = contentInput.value;
  current.updatedAt = new Date().toLocaleDateString("zh-CN");
  persistPosts();
  renderList();
  setStatus("已保存到当前浏览器（localStorage）");
});

deleteBtn.addEventListener("click", () => {
  if (!activeId) return;
  posts = posts.filter((p) => p.id !== activeId);
  activeId = posts[0]?.id ?? null;
  persistPosts();
  render();
  setStatus("已删除");
});

render();