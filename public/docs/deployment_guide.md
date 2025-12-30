# ServerGrid 배포 가이드

`npm run build` 명령어를 통해 생성된 `dist` 폴더에는 웹 서버에 배포 가능한 정적 파일(HTML, CSS, JS)이 포함되어 있습니다.

아래 방법 중 하나를 선택하여 배포할 수 있습니다.

## 1. 간단한 로컬 테스트 (serve 패키지 사용)
Node.js 환경이 있다면 가장 간단하게 실행해 볼 수 있는 방법입니다.

```bash
# serve 패키지 전역 설치 (최초 1회)
npm install -g serve

# dist 폴더 배포 (포트 3000)
serve -s dist -p 3000
```
이제 브라우저에서 `http://localhost:3000`으로 접속 가능합니다.

---

## 2. Nginx 웹 서버 (추천)
리눅스 서버(Ubuntu/CentOS 등)를 운영 중이라면 Nginx를 추천합니다.

### 2-1. Nginx 설치
아직 Nginx가 설치되어 있지 않다면 아래 명령어로 설치합니다.

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install nginx
```

**CentOS/RHEL:**
```bash
sudo yum install epel-release
sudo yum install nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### 2-2. 배포 설정
1. `dist` 폴더의 모든 내용을 서버의 웹 루트 경로(예: `/var/www/server-grid`)로 업로드합니다.
2. Nginx 설정 파일 (`/etc/nginx/sites-available/server-grid` 또는 `/etc/nginx/conf.d/server-grid.conf`)을 작성합니다:

```nginx
server {
    listen 80;
    server_name your-domain.com; # 또는 IP 주소

    root /var/www/server-grid;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```
3. 설정 활성화 (Ubuntu인 경우) 및 재시작:
```bash
# 심볼릭 링크 생성 (Ubuntu/Debian)
sudo ln -s /etc/nginx/sites-available/server-grid /etc/nginx/sites-enabled/
# 문법 검사
sudo nginx -t
# 재시작
sudo systemctl restart nginx
```

---

## 3. Apache 웹 서버
Apache를 사용하는 경우:

1. `dist` 폴더 내용을 웹 루트(예: `/var/www/html`)로 복사합니다.
2. `.htaccess` 파일을 `dist` 경로에 생성하여 라우팅 문제를 해결합니다:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## 중요: 파일 경로 확인
배포 시 `dist/index.html`, `dist/assets` 폴더 구조가 그대로 유지되어야 합니다.
