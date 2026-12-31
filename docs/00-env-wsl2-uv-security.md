# Stage 0：开发环境、SSH 安全与服务器加固

## 本阶段要掌握的直觉
1. **为什么用 WSL2 Ubuntu**：与云服务器同为 Ubuntu 24.04.5 LTS，终端命令、权限、路径、`rsync`、`deploy.sh` 100% 通用。
2. **为什么用 `uv`**：统一管理 Python 版本、`.venv` 虚拟环境与依赖锁文件 `uv.lock`，在本地和 887 MiB 低内存云端都又快又省内存。
3. **为什么要把私钥移出项目目录**：公开仓库里一旦提交私钥或 `.env`，几秒内就会被扫描机器人盗用。
4. **为什么 887 MiB 内存服务器必须开 2 GB Swap**：防止内存瞬时峰值触发 OOM Killer 杀掉进程甚至卡死 SSH；同时坚持“本地 / CI 构建静态前端 `out/`，服务器只跑 Nginx + FastAPI”。
5. **双层防火墙心法**：Azure **NSG（云端外层）** + 服务器 **UFW（系统内层）** 都要放行 `80/443`，后端 `8000` 和数据库 `5432` 只监听 `127.0.0.1`。

## 验收命令
```bash
# 本地 WSL2
uv --version && node -v && pnpm -v
ssh notes-vm "free -h && sudo ufw status && systemctl is-active nginx && ~/.local/bin/uv --version"
```

## 你的动手任务：创建公开 GitHub 仓库并首次推送
1. 在 GitHub 网页新建一个 **Public** 仓库（例如 `personal-blog-fullstack`），**不要**勾选 README / .gitignore（本地已有）。
2. 在 WSL2 中关联远程并推送（SSH 方式）：
   ```bash
   cd ~/projects/fullstack
   git remote add origin git@github.com:<YOUR_GITHUB_USER>/<YOUR_REPO>.git
   git push -u origin main
   ```
