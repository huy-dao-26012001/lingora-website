# Test & Visual QA Report — LINGORA Landing Page (Bước 4)

**Ngày kiểm thử:** 2026-12-09  
**Trạng thái:** COMPLETED WITH LIMITATIONS

> Sections 1–4 record the original single-route QA run; Section 5 contains the locale-specific rerun after `/en` and `/vi` routing was implemented.

## 1. Build, TypeScript, Lint & Formatting

| Kiểm tra                      | Lệnh                             | Kết quả  | Chi tiết                                                                                                      |
| :---------------------------- | :------------------------------- | :------- | :------------------------------------------------------------------------------------------------------------ |
| Production build              | `pnpm run build`                 | **PASS** | Next.js 16.4.6 build thành công; TypeScript hoàn tất không lỗi; prerender `/` và `/_not-found`.               |
| ESLint                        | `pnpm run lint`                  | **PASS** | Exit code 0, không có lint diagnostics.                                                                       |
| Định dạng các file thuộc task | `pnpm exec prettier --check ...` | **PASS** | Kiểm tra riêng các file source/docs đã thay đổi sau khi format.                                               |
| Định dạng toàn repository     | `pnpm run format:check`          | **WARN** | Các file thuộc task đã được xử lý; còn `.github/copilot-instructions.md` không thuộc phạm vi task cần format. |

## 2. Browser Runtime, Network & Assets

- Mở trang `http://localhost:3000/`: **HTTP 200**; title hiển thị đúng.
- Browser ghi nhận **0 console errors**, **0 request lỗi**, **0 phản hồi HTTP >= 400**.
- Toàn bộ **12 ảnh** trong trang được tải và giải mã thành công; **0 ảnh lỗi**. Các ảnh nguồn trong `public/images/` đều có file tương ứng.
- Font `Inter` được áp dụng (`document.fonts.check("16px Inter") === true`).
- Brand icon và các icon giao diện được render dạng SVG; không có request asset icon/font bị lỗi.
- Trong lúc đổi viewport/scroll để kiểm tra ảnh, Next.js dev ghi một cảnh báo LCP cho ảnh Hero và trình duyệt báo preload candidate không còn được dùng sau khi đổi kích thước viewport. Hero hiện dùng `loading="eager"` theo hướng dẫn Next.js 16; cảnh báo chỉ xuất hiện trong lượt kiểm thử responsive, không có console error hay lỗi request.

## 3. Responsive & Interaction Audit

| Viewport           | `innerWidth` | `documentElement.scrollWidth` | Tràn ngang |
| :----------------- | -----------: | ----------------------------: | :--------- |
| Mobile `375x812`   |          375 |                           375 | **Không**  |
| Tablet `768x1024`  |          768 |                           768 | **Không**  |
| Desktop `1440x900` |         1440 |                          1440 | **Không**  |

- Menu mobile: mở và đóng thành công ở `375x812`.
- FAQ accordion: câu hỏi được mở khi tương tác.
- Booking flow: mở dialog, nhập dữ liệu mẫu và hiển thị màn hình xác nhận thành công.
- Theme toggle: đổi trạng thái và khôi phục trạng thái ban đầu thành công.

## 4. Visual QA & Limitations

- Đã chụp và kiểm tra trực quan tại Desktop, Tablet, Mobile. Bố cục Hero, CTA và navigation hiển thị trong viewport; không thấy tràn ngang ở ba kích thước đã kiểm tra.
- **Chưa thể thực hiện pixel diff với Figma:** PLAN ghi nhận Figma MCP đã chạm giới hạn quota; do đó báo cáo chỉ xác nhận bố cục/runtime, không tuyên bố sai khác pixel bằng 0.
- Cảnh báo LCP dev được ghi nhận ở trên; không có lỗi runtime chặn phát hành.

## Kết luận

Build, TypeScript, ESLint, assets và responsive checks đều đạt. QA hoàn tất với giới hạn đối chiếu pixel Figma và một cảnh báo LCP không chặn được ghi nhận rõ ràng.

## 5. Locale Functionality QA — 2026-12-09

| Kiểm tra                  | Kết quả  | Chi tiết                                                                                                                                                                                      |
| :------------------------ | :------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Production build          | **PASS** | Next.js 16.4.6 build thành công; các route `/en` và `/vi` được prerender.                                                                                                                     |
| ESLint / TypeScript       | **PASS** | `pnpm run lint` và `pnpm run type-check` đều exit code 0.                                                                                                                                     |
| Root redirect             | **PASS** | Không có cookie/Accept-Language → `307 /en`; `Accept-Language: vi-VN` → `307 /vi`; cookie locale hợp lệ được ưu tiên hơn header. Redirect đặt cookie `lingora-locale` và `private, no-store`. |
| Locale Selector           | **PASS** | Chuyển `/en` ↔ `/vi`; giữ query và hash. Root `/` sau đó về locale đã lưu.                                                                                                                    |
| Locale UI / SEO           | **PASS** | `<html lang>`, document title, navigation, CTA, form và booking overlay đổi đúng ngôn ngữ; route locale không hỗ trợ trả 404.                                                                 |
| Hydration / console       | **PASS** | Đổi locale và mở booking overlay không phát console errors. Theme được khởi tạo trước paint và vẫn giữ lựa chọn khi đổi locale.                                                               |
| Responsive locale `vi`    | **PASS** | `scrollWidth` bằng viewport tại 375px, 768px và 1440px; không tràn ngang.                                                                                                                     |
| Assets / font locale `vi` | **PASS** | 12/12 ảnh tải thành công; Inter font check thành công với Vietnamese subset.                                                                                                                  |

### Hướng dẫn kiểm thử thủ công

1. Chạy `pnpm run dev` rồi mở `/en` và `/vi`; xác nhận ngôn ngữ trang qua `document.documentElement.lang` và nội dung/metadata.
2. Chuyển locale ở header khi URL có query/hash; xác nhận phần path locale đổi nhưng query/hash được giữ.
3. Reload hoặc mở `/` để xác nhận cookie locale được duy trì. Nếu xóa cookie, header `Accept-Language: vi-VN` chọn `/vi`, còn không có locale phù hợp thì mặc định `/en`.
4. Kiểm tra booking CTA/form, menu mobile, FAQ accordion và theme toggle ở cả hai locale.

Pixel diff trực tiếp với Figma vẫn chưa thực hiện được do quota Figma MCP; giới hạn này không ảnh hưởng kết quả routing, build hoặc runtime.
