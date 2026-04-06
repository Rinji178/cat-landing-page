# Hướng dẫn Deploy (Deployment Notes)

## 1. Nơi Deploy (Hosting)
- **Nền tảng:** Netlify (hoặc Vercel, GitHub Pages) https://app.netlify.com/teams/hnmmnh178/projects
- **Live URL:** [https://ubiquitous-seahorse-b0a65b.netlify.app/]

## 2. Các lệnh quan trọng (Commands)

### Chạy ở môi trường Development (Code & Test trên máy tính)
```bash
npm install   # Cài đặt các thư viện cần thiết (nếu là lần đầu tải code về)
npm run dev   # Mở server local, thường ở link http://localhost:5173, nhưng cần check config ở vite.config.js
```

### Build code để Deploy lên Production
Khi bạn muốn cập nhật code lêm server thật, bạn sẽ cần build code:
```bash
npm run build # Lệnh này sẽ tối ưu hóa code và tạo ra thư mục "dist"
```
Thư mục `dist` chính là thư mục chứa toàn bộ code đã sẵn sàng để đẩy lên Netlify hoặc các nền tảng hosting khác.

## 3. Cách deploy lên Netlify
Nếu bạn sử dụng Netlify, bạn có 2 cách phổ biến để deploy:
1. **Kéo thả (Drag & Drop):** Chạy lệnh `npm run build`, sau đó kéo thả thư mục `dist` vào trang **Netlify Drop**.
2. **Liến kết với GitHub, GitLab... (Continuous Deployment):**
    - Đẩy code này lên GitHub.
    - Vào Netlify, chọn "Add new site" -> "Import an existing project".
    - Kết nối với repo GitHub chứa code này.
    - Build command: `npm run build`
    - Publish directory: `dist`
    - Bấm "Deploy site". Mỗi khi bạn push code mới lên GitHub, Netlify sẽ tự động build và deploy lại.

## 4. Quản lý source code (Git & GitHub)
Để cập nhật tính năng mới lên GitHub sau này (đồng thời kích hoạt luôn Netlify tự build lại dự án), bạn mở Terminal và chạy lần lượt 3 lệnh sau:
```bash
git config --global user.name <name>
git config --global user.email <mail>
git init
git add .
git commit -m "<commit message>"
git branch -M main
git remote add origin <url>
git remote -v
git push -u origin main
```
