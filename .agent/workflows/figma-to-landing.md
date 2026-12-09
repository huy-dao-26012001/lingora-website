---
description: Quy trình tự động xây dựng Landing Page từ Figma với 4 Agents (Plan -> Code -> Review -> Test)
---

Thực hiện nghiêm ngặt quy trình 4 bước sau, không bỏ qua bước nào:

1. **Bước 1 - Planning (Kích hoạt quy tắc `@01-planner.md`):**
   - Đọc dữ liệu từ Figma MCP (hoặc ảnh thiết kế được cung cấp).
   - Tạo và cập nhật chi tiết kiến trúc, design tokens, danh sách component vào file `docs/PLAN.md`.
   - Dừng lại báo cáo cấu trúc và hỏi xác nhận của người dùng trước khi sang Bước 2.

2. **Bước 2 - Coding (Kích hoạt quy tắc `@02-coder.md`):**
   - Đọc `docs/PLAN.md`, triển khai từng batch 2-3 sections vào `/components/`, `/ui/` và lắp ráp tại `app/page.tsx`.
   - Cập nhật tiến độ `[x]` vào `docs/PLAN.md`.

3. **Bước 3 - Code Review (Kích hoạt quy tắc `@03-reviewer.md`):**
   - Kiểm tra toàn bộ code vừa viết ở Bước 2.
   - Ghi nhận xét vào `docs/REVIEW_NOTES.md`. Nếu có lỗi (Critical/Warning), quay lại Bước 2 để sửa cho đến khi đạt `APPROVED`.

4. **Bước 4 - Testing & Visual QA (Kích hoạt quy tắc `@04-tester.md`):**
   - Chạy `npm run build` để kiểm tra lỗi TypeScript/Next.js.
   - Khởi động `npm run dev`, mở Browser Tool của Antigravity tại `http://localhost:3000`.
   - Chụp ảnh màn hình và kiểm tra Responsive (375px, 768px, 1440px), kiểm tra Console Log.
   - Xuất báo cáo vào `docs/TEST_REPORT.md`. Nếu vỡ layout so với Figma, quay lại Bước 2 để tinh chỉnh.
