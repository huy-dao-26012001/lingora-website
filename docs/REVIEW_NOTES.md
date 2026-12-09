STATUS: APPROVED

# Component Reuse Audit & Refactor — 2026-12-09

## 1. Common component inventory and public props

- `Avatar`: required localized `label`; `initials`, `className`.
- `Badge`: `children`, `variant` (`accent | neutral | secondary`), span HTML attributes.
- `Button`: native button HTML attributes (including `type`, `disabled`, `aria-*`, and `onClick`), `variants`, `sizes`, `isDisabled`, `isLoading`, `iconOnly`, `leftIcon`, `rightIcon`, `label`, `children`, `customClassName`.
- `Card`: `as`, `elevated`, `highlighted`, `children`, `className`, HTML attributes for its rendered element.
- `Container`: `as`, `children`, `className`, HTML attributes for its rendered element.
- `Heading`: `as`, `size`, `className`, heading HTML attributes.
- `Input`: required `id` and `label`, optional `error`, `helperText`, and native input HTML attributes.
- `LinkButton`: required `href` and `children`; standard Next.js `Link` props and optional `className`.
- `Logo`: no public props.
- `MobileNavigation`: required `onClose` and localized `messages`.
- `Modal`: required `isOpen`, `onClose`, `title`, `closeLabel`, and `children`.
- `NavItem`: required `href` and `label`; `isActive`, `icon`, `className`, `linkProps`, and list-item HTML attributes.
- `NavList`: required `items`; `orientation`, `className`, `itemClassName`.
- `OverlayButton`: required `overlay` and `label`; `variants`, `sizes`, `rightIcon`, `customClassName`.
- `SectionHeader`: required `eyebrow` and `title`; `description`, `headingAs`, `headingSize`, `className`.
- `Select`: required `id`, `label`, and `options`; `error` and native select HTML attributes.
- `Text`: `as`, `variant`, `className`, and HTML attributes for its rendered element.
- `ThemeToggle`: required localized `messages`.
- `BrandIcon`: SVG props with optional `width`, `height`, and `color`.

The raw interactive controls inside the definitions in `components/common/*` are the component implementations themselves and are intentional.

## 2. Review findings before refactor

- **CRITICAL — `ui/overlays/LandingOverlays.tsx:311`:** a plain `<button>` rendered each journal article selector although `components/common/Button` already provides the shared button behavior and design. Refactored to `Button`, preserving `type="button"`, its `onClick` overlay transition, and the card layout/styles. `Button` now accepts arbitrary `children` for this content and honors native `disabled` alongside `isDisabled` and loading state.
- **Repeated CTA styling — `ui/hero/index.tsx:41` and `ui/learning-experience/index.tsx:55`:** both internal links duplicated the same button-like styling. Refactored to common `LinkButton`, retaining `next/link` navigation semantics, href, content, and responsive width.
- `ui/footer/index.tsx:56`: plain `<a>` is an external social hyperlink, not a button-like action; retained as a semantic anchor with `target`, `rel`, and accessible label.
- `ui/hero/index.tsx` and `ui/learning-experience/index.tsx`: the CTA links remain links via `LinkButton` (backed by Next.js `Link`), preserving navigation semantics and Next.js navigation.
- No plain `<input>`, `<select>`, or `<textarea>` usages were found in `ui/` or `app/`; forms already use common `Input` and `Select`.

## 3. Re-check

- Re-scanned all TSX files in `ui/` and `app/`: no remaining raw `<button>`, `<input>`, `<select>`, or `<textarea>` controls.
- Verified the remaining `<a>` is the footer's external social link and the CTA navigation uses `next/link`.
- Both internal CTA links now use `components/common/LinkButton`.
- Exactly one page `<h1>` remains in the Hero, image elements use `next/image` with alt text, and `app/[locale]/layout.tsx` defines localized title and description metadata.
- QA follow-up: replaced the deprecated Next.js 16 `Image` `priority` prop with `loading="eager"` for the above-the-fold LCP image, matching the installed Image API guidance.
- Source-level review: **APPROVED** for the component reuse and markup criteria above.
- `pnpm run build`: **PASS**, including TypeScript; `pnpm run lint`: **PASS**.

## Locale Routing & Content Review — 2026-12-09

**STATUS: APPROVED**

- Confirmed the original causes: no locale routes/proxy/cookie/dictionaries; static English metadata and `lang`; selector only changed local state; section, navigation, form, and overlay copy remained hardcoded English; root-based hash links did not preserve a locale prefix.
- Reviewed `proxy.ts`, `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`, and the typed locale/content catalogs. Only `en` and `vi` are accepted; `/` uses a validated cookie, then `Accept-Language`, then the English default. Unsupported locale segments return 404.
- Every content string is checked while building the Vietnamese catalog; missing translations throw an explicit error. UI messages (including accessible labels) are passed from Server Components to interactive components, avoiding client-side locale inference.
- Header, Language Selector, Mobile Navigation, Theme Toggle, common Modal, FAQ controls, forms, cards, CTAs, footer, and SEO metadata use the selected locale. Internal navigation now uses locale-relative URLs and the switcher retains query/hash.
- Re-scanned `app/` and `ui/`: no raw `<button>`, `<input>`, `<select>`, or `<textarea>` remains; shared controls use `components/common/`. The remaining footer `<a>` elements are semantic external social links.
- Exactly one page `<h1>` remains; all page images use `next/image` with localized alt text. Inter includes the Vietnamese subset.
- Replaced the inline `next/script` component with a `useServerInsertedHTML` theme initializer after browser testing exposed a React script warning during locale navigation. Verified theme preference still initializes before paint, survives locale changes, and produces no console errors.
- Verification: `pnpm run build`, `pnpm run lint`, and `pnpm run type-check` pass; locale switching, route/cookie behavior, translated booking overlay, responsive widths, images, and font were browser-tested. Detailed results are in [TEST_REPORT.md](./TEST_REPORT.md).

# Code Review Notes — LINGORA Landing Page (Bước 3)

Rà soát toàn bộ mã nguồn theo quy tắc `@03-reviewer.md`:

## 1. Next.js & React Architecture

- `app/[locale]/page.tsx` và `app/[locale]/layout.tsx` là **Server Components**; layout đặt `lang` và metadata dựa theo route.
- Tất cả 15 sections nội dung (`Hero`, `SocialProof`, `LearningJourney`, `Features`, `HowItWorks`, `AboutUs`, `MeetOurTeachers`, `LearningExperience`, `Testimonials`, `BlogResources`, `Community`, `Pricing`, `Faq` wrapper, `FinalCta`, `Footer`) chạy trên server; `'use client'` chỉ giới hạn ở các interactive islands (`Header`, `MobileNavigation`, `Modal`, `OverlayButton`, `ThemeToggle`, `LanguageSelector`, `Sidebar`, `FaqItem`, `FaqAccordion`, `OverlayContext`, `LandingOverlays`).
- `app/[locale]/layout.tsx` cấu hình metadata title và description theo locale.

## 2. SEO & Semantic HTML (Các lỗi đã phát hiện & đã sửa)

- **[Critical - Đã sửa]** `components/common/Logo/index.tsx` trước đó dùng `<Heading as={HeadingElement.Heading1}>`, dẫn đến có 3 thẻ `<h1>` trên trang (`Header`, `Hero`, `Footer`). Đã đổi `Logo` sang `<span>` để đảm bảo **duy nhất một thẻ `<h1>`** nằm trong `ui/hero/index.tsx`.
- **[Warning - Đã sửa]** `ui/header/index.tsx` trước đó bọc `Logo` bằng `<div onClick={...}>`. Đã đổi sang `<Link href="/" aria-label="LINGORA home">` dùng `next/link`.
- **[Warning - Đã sửa]** `ui/how-it-works/index.tsx` và `components/cards/PricingCard/index.tsx` dùng heading tags cho số thứ tự bước (`01`) và giá (`[Price]`). Đã đổi sang `<span>` để giữ cấu trúc phân cấp heading (`h1` → `h2` → `h3`) chuẩn.
- Cấu trúc landmark HTML đầy đủ: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.

## 3. Accessibility (A11y)

- Mọi nút icon-only (`ThemeToggle`, `Sidebar` open button, `MobileNavigation` close button, `Modal` close button) đều có `aria-label` rõ ràng.
- Mọi link mạng xã hội mở tab mới trong `Footer` đều có `rel="noopener noreferrer"` và `aria-label`.
- Toàn bộ `<Image>` dùng `next/image` với `alt` mô tả đầy đủ và `sizes` phù hợp.

## 4. Kết luận

- Đạt tất cả tiêu chí `@03-reviewer.md` sau khi khắc phục các lỗi trên.
- Sẵn sàng chuyển sang **Bước 4 — Testing & Visual QA** (`@04-tester.md`).
