# Profile 项目部署教程

## 前置条件

- 一台 Linux 服务器（Ubuntu/CentOS 均可）
- 服务器已安装 Docker 和 Docker Compose
- 已有域名（可选，没有就用 IP 访问）

## 一、安装 Docker（如已安装可跳过）

### Ubuntu/Debian

```bash
# 更新包索引
sudo apt update

# 安装依赖
sudo apt install -y ca-certificates curl gnupg

# 添加 Docker 官方 GPG 密钥
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# 添加 Docker 仓库
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 安装 Docker
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

### CentOS/RHEL

```bash
# 安装依赖
sudo yum install -y yum-utils

# 添加 Docker 仓库
sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo

# 安装 Docker
sudo yum install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# 启动 Docker
sudo systemctl start docker
sudo systemctl enable docker
```

### 验证安装

```bash
docker --version
docker compose version
```

## 二、上传项目到服务器

### 方式一：scp 命令（推荐）

在本地终端执行：

```bash
scp -r ./Profile/ root@你的服务器IP:/root/profile/
```

### 方式二：FTP 工具

使用 FileZilla 等 FTP 工具，连接服务器后将整个 `Profile` 文件夹上传到 `/root/profile/`。

### 方式三：git clone（如果代码在 Git 仓库）

```bash
cd /root
git clone https://你的仓库地址.git profile
```

## 三、项目文件说明

上传后的目录结构：

```
/root/profile/
├── Dockerfile              # Docker 构建文件
├── docker-compose.yml      # Docker Compose 配置
├── index.html              # 首页
├── blog.html               # 博客列表页
├── blog-post-1.html        # 博客文章
├── blog-post-2.html
├── blog-post-3.html
├── css/
│   └── style.css           # 样式文件
├── js/
│   └── main.js             # 脚本文件
└── assets/
    └── images/
        └── avatar.svg      # 头像图片
```

## 四、构建并启动容器

```bash
cd /root/profile

# 构建镜像并启动容器
docker compose up -d
```

执行后会看到类似输出：

```
[+] Building 15.2s (7/7) FINISHED
[+] Running 2/2
 ✔ Network profile_default  Created
 ✔ Container profile        Started
```

### 验证是否启动成功

```bash
# 查看容器状态
docker ps

# 应该能看到类似输出：
# CONTAINER ID   IMAGE          STATUS          PORTS                NAMES
# abc123         profile-profile  Up 2 minutes  0.0.0.0:80->80/tcp   profile
```

## 五、访问项目

浏览器打开：

```
http://你的服务器IP
```

即可看到项目首页。

## 六、常用管理命令

```bash
# 停止容器
docker compose down

# 重启容器
docker compose restart

# 查看容器日志
docker compose logs -f

# 更新项目后重新部署
docker compose down
docker compose up -d --build
```

## 七、配置域名和 HTTPS（可选）

如果有域名，可以配置 Nginx 反向代理并启用 HTTPS。

### 7.1 域名解析

在域名管理后台添加 A 记录，指向你的服务器 IP。

### 7.2 修改 docker-compose.yml，添加 Nginx 反向代理

创建文件 `/root/profile/nginx/conf.d/default.conf`：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://profile:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

修改 `docker-compose.yml`：

```yaml
services:
  profile:
    build: .
    container_name: profile
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    container_name: profile-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
      - /etc/letsencrypt:/etc/letsencrypt
    depends_on:
      - profile
    restart: unless-stopped
```

### 7.3 申请 SSL 证书

```bash
# 安装 certbot
sudo apt install -y certbot

# 申请证书
sudo certbot certonly --standalone -d your-domain.com

# 证书会保存在 /etc/letsencrypt/live/your-domain.com/
```

然后在 Nginx 配置中加上 HTTPS：

```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        proxy_pass http://profile:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$host$request_uri;
}
```

重新启动：

```bash
cd /root/profile
docker compose down
docker compose up -d
```

## 八、多项目部署参考

如果有多个项目，每个项目分配不同端口即可：

| 项目 | 端口映射 |
|------|----------|
| profile（主项目） | 80:80 |
| 项目B | 8081:80 |
| 项目C | 8082:80 |

其他项目的 `docker-compose.yml` 中修改端口映射：

```yaml
ports:
  - "8081:80"
```

## 九、常见问题

### Q: 端口被占用怎么办？

```bash
# 查看占用端口的进程
sudo lsof -i :80

# 停止占用端口的服务（如已安装的 nginx）
sudo systemctl stop nginx
sudo systemctl disable nginx
```

### Q: 容器启动失败怎么排查？

```bash
# 查看容器日志
docker compose logs

# 查看详细错误
docker inspect profile
```

### Q: 如何更新项目内容？

将新文件上传到 `/root/profile/` 后执行：

```bash
cd /root/profile
docker compose down
docker compose up -d --build
```

### Q: 如何设置开机自启？

`docker-compose.yml` 中已配置 `restart: unless-stopped`，服务器重启后容器会自动启动。
