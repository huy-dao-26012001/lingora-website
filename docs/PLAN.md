# LINGORA Landing Page — Architecture & Implementation Plan

> **Trạng thái tổng thể:** COMPLETED WITH LIMITATIONS — Landing Page và locale `en`/`vi` đã triển khai; build, lint, type-check và kiểm thử chuyển ngôn ngữ đều đạt. Chưa thể pixel-diff với Figma do giới hạn quota; chi tiết tại [TEST_REPORT.md](./TEST_REPORT.md).

> **Nguồn Figma:** `https://www.figma.com/design/fcV920lq8jRlzRTUVMisNN/Lingora-website`
> **Trạng thái Figma MCP khi lập kế hoạch:**
>
> - Đã đọc thành công toàn bộ cấu trúc 3 trang (`01 — Cover & Design System` `0:1`, `02 — Landing Page` `2:7`, `03 — Responsive & Prototypes` `2:8`) qua `get_metadata`.
> - Các lệnh `get_variable_defs` và `get_design_context` chạm giới hạn lượt gọi của gói **Figma Starter** (`mcp_rate_limit_paywall`), nên chưa thể tải trực tiếp screenshot render, SVG chi tiết, box-shadow chính xác, full copy (metadata cắt ở ~40 ký tự) và URL tải 8 ảnh `Media/*`.

---

## 1. Design Tokens (Trích xuất từ Figma `01 — Cover & Design System` & đối chiếu `styles/`)

### 1.1. Semantic Colors

> Ghi chú đối chiếu codebase hiện tại (`styles/colors.css`): đa số token Light & Dark đã được cấu hình sẵn. Riêng token `--border` ở Light mode trong Figma swatch `3:4193` là `#DCDDD7`, còn `styles/colors.css` đang để `#dcdcdc` (sẽ đồng bộ ở Bước 2 nếu xác nhận).

| Token                           | Light Mode (Figma `3:4145`)          | Dark Mode (`styles/colors.css`) | CSS Variable           |
| :------------------------------ | :----------------------------------- | :------------------------------ | :--------------------- |
| Primary                         | `#292B65`                            | `#bcbeff`                       | `--primary`            |
| Primary Hover                   | `#202150`                            | `#ced0ff`                       | `--primary-hover`      |
| Primary Active                  | `#191A42`                            | `#a3a6f5`                       | `--primary-active`     |
| On Primary / Primary Foreground | `#FFFFFF`                            | `#171b32`                       | `--primary-foreground` |
| Secondary                       | `#F47E63`                            | `#ff987f`                       | `--secondary`          |
| Accent                          | `#D5EAE1`                            | `#254e46`                       | `--accent`             |
| Brand Ink                       | `#292B65`                            | `#292b65`                       | `--brand-ink`          |
| On Brand                        | `#FFFFFF`                            | `#ffffff`                       | `--on-brand`           |
| Background                      | `#F8F7F2`                            | `#121722`                       | `--background`         |
| Surface                         | `#FFFFFF`                            | `#1c2331`                       | `--surface`            |
| Surface Elevated                | `#EFEEE8`                            | `#252e3d`                       | `--surface-elevated`   |
| Text Primary / Foreground       | `#20253A`                            | `#f3f1e9`                       | `--foreground`         |
| Text Secondary                  | `#555C6B`                            | `#bcc3d0`                       | `--text-secondary`     |
| Text Muted                      | `#6B7280`                            | `#a8b0c0`                       | `--text-muted`         |
| Border                          | `#DCDDD7` (code hiện tại: `#dcdcdc`) | `#3d4758`                       | `--border`             |
| Divider                         | `#E5E5DE`                            | `#303b4a`                       | `--divider`            |
| Success                         | `#216951`                            | `#87d4b6`                       | `--success`            |
| Warning                         | `#8B5C13`                            | `#f1ca7f`                       | `--warning`            |
| Error                           | `#B53B3B`                            | `#ff9a9a`                       | `--error`              |
| Information                     | `#354D9A`                            | `#abbdff`                       | `--information`        |
| Focus Ring                      | `#5258CA`                            | `#b7b9ff`                       | `--focus-ring`         |

### 1.2. Typography (`Inter` via `next/font/google`)

Font gia đình: `Inter` (`--font-inter` trong `app/layout.tsx` & `utils/fonts.ts`).

> Lưu ý codebase: `utils/fonts.ts` hiện chỉ nạp `weight: ["500", "600"]`; các style Body (`Body Large`, `Body Medium`, `Body Small`, `Caption`) cần thêm weight `400` để khớp render chuẩn.

| Style Token (Figma `3:4232`) | Size / Line-Height                     | Letter Spacing | Weight | Tailwind Utility (`styles/typography.css`) |
| :--------------------------- | :------------------------------------- | :------------- | :----- | :----------------------------------------- |
| `LINGORA/Display Large`      | `80px / 84px` (`5rem / 5.25rem`)       | `-0.03em`      | `500`  | `text-display-lg`                          |
| `LINGORA/Display Medium`     | `64px / 70px` (`4rem / 4.375rem`)      | `-0.03em`      | `500`  | `text-display-md`                          |
| `LINGORA/Heading 1`          | `56px / 62px` (`3.5rem / 3.875rem`)    | `-0.03em`      | `500`  | `text-heading-1`                           |
| `LINGORA/Heading 2`          | `44px / 52px` (`2.75rem / 3.25rem`)    | `-0.03em`      | `500`  | `text-heading-2`                           |
| `LINGORA/Heading 3`          | `28px / 36px` (`1.75rem / 2.25rem`)    | `—`            | `500`  | `text-heading-3`                           |
| `LINGORA/Heading 4`          | `22px / 30px` (`1.375rem / 1.875rem`)  | `—`            | `600`  | `text-heading-4`                           |
| `LINGORA/Body Large`         | `18px / 29px` (`1.125rem / 1.8125rem`) | `—`            | `400`  | `text-body-lg`                             |
| `LINGORA/Body Medium`        | `16px / 26px` (`1rem / 1.625rem`)      | `—`            | `400`  | `text-body-md`                             |
| `LINGORA/Body Small`         | `14px / 22px` (`0.875rem / 1.375rem`)  | `—`            | `400`  | `text-body-sm`                             |
| `LINGORA/Label`              | `12px / 18px` (`0.75rem / 1.125rem`)   | `—`            | `600`  | `text-label`                               |
| `LINGORA/Caption`            | `12px / 18px` (`0.75rem / 1.125rem`)   | `—`            | `400`  | `text-caption`                             |
| `LINGORA/Button`             | `14px / 20px` (`0.875rem / 1.25rem`)   | `—`            | `600`  | `text-button`                              |

### 1.3. Spacing, Layout Grid, Border Radius, Shadows & Motion

- **Spacing Scale (`3:4273`):** `4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px, 120px` (bội số `4px`).
  - Padding dọc section trên Desktop: phổ biến `96px` (`py-24`); trên Tablet & Mobile: `64px` (`py-16`).
- **Responsive Grid (`3:4318`):**
  - **Desktop (`1440px`):** 12 cột · `24px` gutter · `80px` margin · `1280px` max-width container.
  - **Tablet (`768px`):** 8 cột · `24px` gutter · `32px` margin · `704px` container.
  - **Mobile (`390px`):** 4 cột · `16px` gutter · `24px` margin · `342px` container.
- **Border Radius (`3:4313` & `styles/metrics.css`):** `8px` (`rounded-8`), `12px` (`rounded-12`), `16px` (`rounded-16`), `24px` (`rounded-24`), `32px` (`rounded-32`).
- **Box Shadows & Elevation:**
  - Dropdown / Popover / Modal: sử dụng elevation layer (`shadow-lg` / `shadow-xl` kết hợp `border border-divider bg-surface`) — giá trị blur/spread chi tiết từ Figma đang bị chặn bởi quota Starter, cần xác nhận khi có screenshot hoặc `get_design_context`.
- **Motion (`3:4328`):** Buttons dùng `120ms` state transitions (`duration-120` hoặc `duration-150`); Dialogs / Drawer mở mượt với transition opacity/transform.

---

## 2. Kiến trúc Next.js App Router & Kiểm kê Codebase

### 2.1. Kiểm kê ban đầu (trước khi hoàn thiện Landing Page)

- **Đã có sẵn:**
  - `app/layout.tsx`, `app/globals.css`, `styles/colors.css`, `styles/typography.css`, `styles/metrics.css`, `utils/fonts.ts`, `utils/theme.ts`
  - `components/common/`: `Button`, `Heading`, `Text` (chưa re-export trong `components/common/index.ts`), `Logo`, `NavItem`, `NavList`, `MobileNavigation`, `ThemeToggle`, `icons/Brand`
  - `components/`: `Navbar`, `LanguageSelector`, `Sidebar`
  - `ui/header/index.tsx` (lưu ý: `app/layout.tsx` đang import `@/ui/Header` trong khi thư mục là `ui/header` — cần chuẩn hóa casing).
  - `constants/`: `components.ts`, `navigation.ts`, `theme.ts`
- **Cần bổ sung / hoàn thiện ở Bước 2:**
  - Re-export `Text` trong `components/common/index.ts`, đồng bộ `#DCDDD7` & weight `400` cho `Inter`.
  - Context hoặc state điều phối ngôn ngữ (`Locale`) & các Modal/Overlay dùng chung toàn trang (`ModalContext` hoặc state tập trung tại client shell).
  - Các component tái sử dụng trong `components/` và 15 section còn lại trong `ui/`, sau đó lắp ráp vào `app/page.tsx` (và `app/layout.tsx` cho Header/Footer/Overlays).

### 2.2. Cấu trúc `components/` (Reusable Components)

| Component               | Đường dẫn dự kiến                                       | Nguồn Figma (`2:111` Component Library)                             | Trạng thái                  |
| :---------------------- | :------------------------------------------------------ | :------------------------------------------------------------------ | :-------------------------- |
| `Button`                | `components/common/Button/`                             | `Action/Button` (`Primary`, `Secondary`, `Text`, `Icon`)            | Đã có (cần rà soát variant) |
| `Heading`               | `components/common/Heading/`                            | Typography Headings & Display                                       | Đã có                       |
| `Text`                  | `components/common/Text/`                               | Typography Body / Label / Caption                                   | Đã có (chưa export index)   |
| `Logo`                  | `components/common/Logo/`                               | `Brand/Logo`                                                        | Đã có                       |
| `ThemeToggle`           | `components/common/ThemeToggle/`                        | `Navigation/Theme toggle`                                           | Đã có                       |
| `LanguageSelector`      | `components/LanguageSelector/`                          | `Navigation/Language selector`                                      | Đã có                       |
| `Navbar` & `Sidebar`    | `components/Navbar/`, `components/Sidebar/`             | `Layout/Header / Navigation`, `Layout/Mobile navigation`            | Đã có                       |
| `Container`             | `components/common/Container/`                          | Grid container (`1280px`, `80/32/24px` margins)                     | Cần tạo                     |
| `SectionHeader`         | `components/common/SectionHeader/`                      | Pattern Eyebrow (`Label`) + `Heading` + Lead `Text`                 | Cần tạo                     |
| `Badge`                 | `components/common/Badge/`                              | `Feedback/Badge` (`2:161`)                                          | Cần tạo                     |
| `Avatar`                | `components/common/Avatar/`                             | `People/Avatar` (`2:301`, `48x48`)                                  | Cần tạo                     |
| `Card`                  | `components/common/Card/`                               | Base surface card (`rounded-16/24`, `border-divider`, `bg-surface`) | Cần tạo                     |
| `Input` & `Select`      | `components/common/Input/`, `components/common/Select/` | `Form/Input field`, `Form/Select dropdown`                          | Cần tạo                     |
| `Accordion` / `FaqItem` | `components/FaqItem/`                                   | `Disclosure/FAQ` (`2:243`, Closed/Open)                             | Cần tạo                     |
| `Modal`                 | `components/common/Modal/`                              | `Layout/Modal` (`3:4079`, `480px` desktop / `342px` mobile)         | Cần tạo                     |
| `CourseCard`            | `components/cards/CourseCard/`                          | `Cards/Course card` (`2:245`)                                       | Cần tạo                     |
| `FeatureCard`           | `components/cards/FeatureCard/`                         | `Cards/Feature card` (`2:251`)                                      | Cần tạo                     |
| `TeacherCard`           | `components/cards/TeacherCard/`                         | `Cards/Teacher card` (`2:256`)                                      | Cần tạo                     |
| `BlogCard`              | `components/cards/BlogCard/`                            | `Cards/Blog card` (`2:266`)                                         | Cần tạo                     |
| `PricingCard`           | `components/cards/PricingCard/`                         | `Cards/Pricing card` (`2:272`)                                      | Cần tạo                     |

### 2.3. Cấu trúc `ui/` (16 Landing Page Sections + Overlays)

Thứ tự khớp với frame `Desktop · Light · 1440` (`2:85`), `Desktop · Dark · 1440` (`2:645`), `Tablet · Light · 768` (`2:1001`) và `Mobile · Light · 390` (`2:1368`):

|  #  | Section / Khối               | Thư mục `ui/`             | Node ID (Desktop Light)  | Layout Responsive (Desktop 1440 → Tablet 768 → Mobile 390)                                                                                                           |
| :-: | :--------------------------- | :------------------------ | :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | Header / Navigation          | `ui/header/`              | `2:86` (`88px` / `80px`) | Desktop: Logo + 7 nav links + Language + Theme + Login + CTA; Tablet/Mobile: Logo + Language + Theme + Hamburger drawer (`Sidebar`)                                  |
|  2  | Hero                         | `ui/hero/`                | `2:87`                   | Desktop: Split 2 cột (`608px` story + `608px` photo + bar `"Hello, world."` / `"Xin chào, thế giới."`); Tablet/Mobile: Stack 1 cột, 2 CTA buttons full-width xếp dọc |
|  3  | Social Proof                 | `ui/social-proof/`        | `2:88`                   | Desktop: 4 cột metrics + caption; Tablet: grid 2×2; Mobile: stack dọc / 2×2 gọn                                                                                      |
|  4  | Choose Your Learning Journey | `ui/learning-journey/`    | `2:89`                   | Desktop & Tablet: 2 cột (`Learn English`, `Learn Vietnamese` CourseCard); Mobile: 1 cột                                                                              |
|  5  | Features                     | `ui/features/`            | `2:90`                   | Desktop: 3 cột × 2 hàng (6 FeatureCards); Tablet: 2 cột × 3 hàng; Mobile: 1 cột × 6                                                                                  |
|  6  | How It Works                 | `ui/how-it-works/`        | `2:91`                   | Desktop: 3 cột (`01`, `02`, `03`); Tablet: 2 cột (`01`, `02` hàng 1, `03` hàng 2); Mobile: 1 cột                                                                     |
|  7  | About Us                     | `ui/about-us/`            | `2:92`                   | Desktop: Split 2 cột (Ảnh studio trái + Philosophy phải + CTA `Meet Our Team`); Tablet/Mobile: Stack ảnh trên, text dưới                                             |
|  8  | Meet Our Teachers            | `ui/meet-our-teachers/`   | `2:93`                   | Desktop: 3 cột TeacherCard + note + CTA `Meet All Teachers`; Tablet: 2 cột (2+1); Mobile: 1 cột                                                                      |
|  9  | Learning Experience          | `ui/learning-experience/` | `2:94`                   | Desktop: Split 2 cột (4 bullet highlights trái + Lesson preview card `"At your neighborhood café"` phải); Tablet/Mobile: Stack 1 cột                                 |
| 10  | Testimonials                 | `ui/testimonials/`        | `2:95`                   | Desktop: Split 2 cột (Quote lớn trái + Student avatar & info phải); Tablet/Mobile: Stack 1 cột                                                                       |
| 11  | Blog & Resources             | `ui/blog-resources/`      | `2:96`                   | Desktop: 3 cột BlogCard + sub-note + CTA `Explore All Articles`; Tablet: 2 cột (2+1); Mobile: 1 cột                                                                  |
| 12  | Community                    | `ui/community/`           | `2:97`                   | Desktop: Split 2 cột (Invitation + CTA `Join Our Community` trái + Photo phải); Tablet/Mobile: Stack 1 cột                                                           |
| 13  | Pricing                      | `ui/pricing/`             | `2:98`                   | Desktop: 3 cột (`Starter`, `Standard` highlighted, `Premium`) + footnote; Tablet: 2 cột (2+1); Mobile: 1 cột                                                         |
| 14  | FAQ                          | `ui/faq/`                 | `2:99`                   | 1 cột danh sách 7 câu hỏi accordion (`Disclosure/FAQ`, câu 1 mở mặc định) + CTA `Contact Us`                                                                         |
| 15  | Final CTA                    | `ui/final-cta/`           | `2:100`                  | Banner nhấn mạnh: Eyebrow + Heading + Subtitle + 2 nút (`Book Your Free Trial`, `Contact Us`)                                                                        |
| 16  | Footer                       | `ui/footer/`              | `2:101`                  | Desktop: 4 cột (`Brand & contact`, `Learn`, `LINGORA`, `Explore`) + legal/social bar; Tablet: 2×2; Mobile: 1 cột                                                     |
|  +  | Interactive Overlays         | `ui/overlays/`            | `3:2430`–`3:3281`        | Modals: Booking (General / Starter / Standard / Premium) → Success, Contact, Language, Course (EN / VI), Article (1–3), Teachers, Journal, Login, Community          |

---

## 3. Danh sách Assets cần Export từ Figma (`public/images/`)

Từ frame `2:102` (`Photography · Concept imagery`) và các component trên trang `01` & `02`:

| Asset Name (Figma)           | Node ID | Kích thước gốc Figma     | Vị trí sử dụng trên Landing Page                                                   | Đường dẫn đích dự kiến                                                   |
| :--------------------------- | :------ | :----------------------- | :--------------------------------------------------------------------------------- | :----------------------------------------------------------------------- |
| `Media/Conversation`         | `2:103` | `420 × 280` (aspect 3:2) | Hero photography (`2:337`), Overlay Course (`Learning together`)                   | `public/images/media-conversation.webp`                                  |
| `Media/English`              | `2:104` | `420 × 280`              | Course Card: `Learn English` (`2:360`)                                             | `public/images/media-english.webp`                                       |
| `Media/Vietnamese`           | `2:105` | `420 × 280`              | Course Card: `Learn Vietnamese` (`2:366`)                                          | `public/images/media-vietnamese.webp`                                    |
| `Media/Team`                 | `2:106` | `420 × 280`              | About Us (`Our studio` `2:426`), Community (`Our international community` `2:527`) | `public/images/media-team.webp`                                          |
| `Media/Teacher English`      | `2:107` | `420 × 280`              | Meet Our Teachers: `Teacher 01` (`2:441`)                                          | `public/images/media-teacher-english.webp`                               |
| `Media/Teacher Vietnamese`   | `2:108` | `420 × 280`              | Meet Our Teachers: `Teacher 02` (`2:447`)                                          | `public/images/media-teacher-vietnamese.webp`                            |
| `Media/Teacher Conversation` | `2:109` | `420 × 280`              | Meet Our Teachers: `Teacher 03` (`2:453`)                                          | `public/images/media-teacher-conversation.webp`                          |
| `Media/Vietnam culture`      | `2:110` | `420 × 280`              | Learning Experience (`2:474`), Blog & Resources cards (`2:497`, `2:503`, `2:509`)  | `public/images/media-vietnam-culture.webp`                               |
| `People/Avatar`              | `2:301` | `48 × 48`                | Hero learner welcome (`2:334`), Testimonials student avatar (`2:488`)              | `public/images/avatar-student.webp` (hoặc SVG/Component nếu là monogram) |
| `Brand/Logo`                 | `2:115` | `185 × 36`               | Header (`2:303`), Footer (`2:618`)                                                 | Đã có `BrandIcon` + `Logo` (`components/common/Logo`)                    |

> **Lưu ý về Icons & Assets:** Do gói Figma Starter hết lượt gọi `get_design_context`, các URL ảnh của 8 `Media/*` và bộ SVG icons (nếu có ngoài `react-icons`) chưa được tải về `public/`. Cần nguồn ảnh export/screenshot hoặc dùng ảnh tạm có cấu trúc tương ứng nếu người dùng đồng ý.

---

## 4. Checklist Triển khai (Dùng cho Bước 2 — Coding)

### Chuẩn bị nền tảng (Foundation & Shared Components)

- [x] Chuẩn hóa `styles/colors.css` (`--border: #dcddd7`), `utils/fonts.ts` (thêm weight `400` cho `Inter`), `components/common/index.ts` (export `Text`), sửa casing import `@/ui/header` trong `app/layout.tsx`.
- [x] Tạo `Container`, `SectionHeader`, `Card`, `Badge`, `Avatar`, `Input`, `Select`, `Modal` trong `components/common/`.
- [x] Tạo dữ liệu có cấu trúc tại `constants/` (`landing.ts`: copy, features, steps, teachers, articles, plans, faqs) và các card components (`CourseCard`, `FeatureCard`, `TeacherCard`, `BlogCard`, `PricingCard`, `FaqItem`).

### Batch 1 — Hero, Social Proof, Learning Journey (3 sections)

- [x] `ui/hero/` (Desktop split + language exchange bar + Tablet/Mobile stack)
- [x] `ui/social-proof/` (4 metric blocks + caption)
- [x] `ui/learning-journey/` (2 CourseCards: English & Vietnamese + trigger `CourseModal`)

### Batch 2 — Features, How It Works, About Us (3 sections)

- [x] `ui/features/` (Grid 6 FeatureCards, responsive 3→2→1 cột)
- [x] `ui/how-it-works/` (3 bước `01`, `02`, `03`, responsive 3→2→1 cột)
- [x] `ui/about-us/` (Split Studio image + Lingora philosophy + CTA `Meet Our Team`)

### Batch 3 — Meet Our Teachers, Learning Experience, Testimonials (3 sections)

- [x] `ui/meet-our-teachers/` (3 TeacherCards + note + CTA `Meet All Teachers`)
- [x] `ui/learning-experience/` (4 highlights + Lesson preview card `"Cho mình một cà phê sữa đá."`)
- [x] `ui/testimonials/` (Editorial quote + Student details & avatar)

### Batch 4 — Blog & Resources, Community, Pricing (3 sections)

- [x] `ui/blog-resources/` (3 BlogCards + sub-note + CTA `Explore All Articles`)
- [x] `ui/community/` (Invitation + CTA `Join Our Community` + Photo)
- [x] `ui/pricing/` (3 plan cards: Starter / Standard highlighted / Premium + trigger BookingModal theo gói)

### Batch 5 — FAQ, Final CTA, Footer & Interactive Modals (3 sections + Overlays)

- [x] `ui/faq/` (7 FAQ items dạng Accordion + CTA `Contact Us`)
- [x] `ui/final-cta/` (Headline + 2 action buttons)
- [x] `ui/footer/` (4 cột links + social links + copyright & disclaimer)
- [x] `ui/overlays/` & kết nối `Header` (`Login`, `Book a Free Trial`) + lắp ráp toàn bộ 16 sections vào `app/[locale]/page.tsx`.
- [x] Audit & refactor component reuse cho `ui/` và `app/` (xem `docs/REVIEW_NOTES.md`).

### Bước 4 — Testing & Visual QA

- [x] `pnpm run build`: Next.js build và TypeScript pass.
- [x] `pnpm run lint`: ESLint pass.
- [x] Runtime, assets, fonts, responsive 375/768/1440 và các tương tác chính đã kiểm tra.
- [x] Báo cáo hoàn tất tại `docs/TEST_REPORT.md`; pixel diff Figma được ghi là giới hạn do Figma MCP hết quota.

## 5. Hoàn thiện locale (English / Vietnamese)

**STATUS: COMPLETED**

### Chẩn đoán

- Ban đầu chỉ có route `/`, `<html lang="en">` và metadata tiếng Anh; không có proxy, cookie locale hay dictionary.
- Language Selector chỉ đổi state cục bộ trong Header, nên URL và nội dung không đổi, đồng thời mất lựa chọn khi reload.
- Nội dung các section, navigation, form và overlays được viết cố định bằng tiếng Anh.
- Link nội bộ dạng `/#section` làm rơi prefix locale khi chuyển sang routing theo ngôn ngữ.

### Triển khai

- Tạo route gốc `app/[locale]/` cho `/en` và `/vi`; static params chỉ liệt kê locale hỗ trợ, route locale lạ trả 404.
- Tạo `proxy.ts`: `/` ưu tiên cookie `lingora-locale`, sau đó dò `Accept-Language`, cuối cùng mặc định `en`. Mọi route locale hợp lệ đồng bộ cookie một năm; response redirect được đánh dấu `private, no-store`.
- Tạo catalog có kiểu cho UI và bản dịch nội dung. Bản dịch nội dung kiểm tra runtime và báo lỗi rõ nếu thiếu chuỗi thay vì âm thầm hiển thị tiếng Anh.
- Locale Selector điều hướng bằng App Router, giữ nguyên pathname, query và hash. Link nội bộ section dùng hash tương đối để giữ prefix locale.
- Metadata SEO, Open Graph locale, accessible labels, form, overlays, footer và `<html lang>` được cập nhật theo route. Font Inter bổ sung Vietnamese subset.
- Khởi tạo theme bằng `useServerInsertedHTML` để giữ hành vi đọc `localStorage` trước lần paint đầu mà không phát cảnh báo script khi đổi locale.

### Cách kiểm thử

1. Chạy `pnpm run dev`, truy cập `/en` và `/vi`; kiểm tra title, nội dung, và `document.documentElement.lang`.
2. Dùng Language Selector để đổi ngôn ngữ khi đang ở một hash/query; xác nhận URL giữ nguyên hash/query và nội dung/metadata đổi theo route.
3. Reload hoặc truy cập `/`; lựa chọn trước đó phải được giữ qua cookie. Khi cookie chưa có, `Accept-Language: vi-VN` chuyển hướng `/vi`; nếu không có locale phù hợp thì mặc định `/en`.
4. Thử CTA/booking form, menu mobile, FAQ, và theme toggle trên cả hai locale.
5. Đã xác nhận `pnpm run build`, `pnpm run lint`, `pnpm run type-check`; browser QA locale, assets, font và overflow 375/768/1440 được ghi tại [TEST_REPORT.md](./TEST_REPORT.md).
