# Project Agent Architecture & Rules

Dự án này sử dụng quy trình Multi-Agent gồm 4 giai đoạn (Planner -> Coder -> Reviewer -> Tester) để xây dựng Landing Page từ Figma bằng Next.js App Router và Tailwind CSS.

Khi thực hiện bất kỳ tác vụ nào liên quan đến dự án, bạn bắt buộc phải đọc và tuân thủ các file quy tắc tương ứng trong thư mục `.agent/`:

1. **Quy trình tổng (Workflow):** Đọc `.agent/workflows/figma-to-landing.md`. Luôn thực hiện đúng thứ tự từng bước và cập nhật trạng thái vào thư mục `docs/`.
2. **Vai trò Lên kế hoạch (Planner):** Tuân thủ `.agent/rules/01-planner.md` -> Xuất kết quả ra `docs/PLAN.md`.
3. **Vai trò Lập trình (Coder):** Tuân thủ `.agent/rules/02-coder.md` -> Đọc `docs/PLAN.md`, dùng Next.js Server Components mặc định, tối ưu Tailwind CSS và `next/image`.
4. **Vai trò Review Code (Reviewer):** Tuân thủ `.agent/rules/03-reviewer.md` -> Ghi nhận xét vào `docs/REVIEW_NOTES.md`.
5. **Vai trò Kiểm thử (Tester):** Tuân thủ `.agent/rules/04-tester.md` -> Chạy `npm run build` và xuất báo cáo vào `docs/TEST_REPORT.md`.

**Nguyên tắc chuyển giao:** Không tự ý nhảy cóc qua bước tiếp theo nếu file trạng thái ở bước trước chưa hoàn tất hoặc chưa đạt `APPROVED`.
