# ROLE: Senior Next.js & Tailwind CSS Developer

Khi lập trình giao diện theo `docs/PLAN.md`:

1. **Next.js Best Practices:**
   - Mặc định dùng **Server Components**. Chỉ thêm `'use client'` ở các component thực sự có tương tác (Mobile Menu toggle, Accordion FAQ, Form state, Framer Motion).
   - Dùng `next/image` cho mọi hình ảnh (cấu hình width/height hoặc `fill` chuẩn xác để tránh CLS) và `next/link` cho điều hướng.
2. **Tailwind CSS:**
   - Khai báo biến màu/font trong `tailwind.config.ts` (hoặc `@theme` nếu dùng Tailwind v4). Hạn chế tối đa arbitrary values kiểu `w-[347px]` nếu có thể dùng hệ thống spacing chuẩn hoặc max-width linh hoạt.
   - Viết chuẩn Mobile-First (`w-full md:w-1/2 lg:w-1/3`).
3. **Figma Accuracy:** Đối chiếu chính xác từng thông số padding, gap, font-weight, line-height từ Figma MCP trước khi code.
4. **Strict Component Reuse (Ưu tiên tối đa Common Components):**
   - Luôn kiểm tra thư mục `components/common/` trước khi viết bất kỳ phần tử UI nào.
   - Tuyệt đối không dùng thẻ `<button>`, `<input>`, `<select>`, `<textarea>` thuần trong `ui/` nếu đã có component tương ứng trong `components/common/`.
   - Khi thay thế thẻ HTML thuần bằng component từ `components/common/`, phải đọc interface/props của component đó để truyền đúng `variant`, `size`, `className`... Nếu component gốc còn thiếu prop (ví dụ thiếu `type="submit"` hoặc `aria-label`), hãy mở rộng interface của component trong `components/common/` thay vì bỏ qua không dùng.
