# LIVLY — Landing page bất động sản cao cấp

LIVLY là landing page giới thiệu nền tảng bất động sản, được xây dựng bằng Next.js (App Router) theo phong cách tối giản, hiện đại, ưu tiên hình ảnh kiến trúc và trải nghiệm rõ ràng.

> Nguồn cảm hứng thiết kế: [Livly — Modern Real Estate Landing Page Design (Dribbble)](https://dribbble.com/shots/28014329-Livly-Modern-Real-Estate-Landing-Page-Design). Đây là bản triển khai gốc, không sao chép mã nguồn/tài sản độc quyền của bản tham chiếu.

## Công nghệ

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animation)
- **Lucide React** (icon)
- **React Hook Form** (validate form)
- Font: **Manrope** (heading) + **Inter** (body), tối ưu bằng `next/font`

## Tính năng chính

- 9 section theo đúng bố cục: Header/Nav, Hero, Explore/Categories, Featured Properties, About, Services, Testimonials, Insights, Footer/Contact.
- Tìm kiếm bất động sản (location / type / price) đồng bộ query URL.
- Lọc theo danh mục và trạng thái (For Sale / For Rent / New Listing), có trạng thái rỗng.
- Lưu yêu thích (favorite) bằng `localStorage`.
- Trang chi tiết bất động sản (`/properties/[slug]`) và bài viết insight (`/insights/[slug]`), trang 404.
- Slider testimonial, form liên hệ & newsletter có validate.
- Responsive (desktop/tablet/mobile), animation nhẹ, hỗ trợ `prefers-reduced-motion`.

## Yêu cầu

- Node.js 18+ (khuyến nghị bản LTS mới)
- npm

## Chạy dự án

```bash
# Cài dependency
npm install

# Chạy môi trường phát triển
npm run dev

# Kiểm tra lint + type
npm run lint
npm run typecheck

# Build production
npm run build

# Chạy bản production
npm run start
```

Mở [http://localhost:3000](http://localhost:3000) để xem trang.

## Cấu trúc thư mục

```text
app/                  # App Router (layout, page, routes động, globals.css)
components/
  layout/             # Header, Footer
  sections/           # Các section trang chủ
  ui/                 # Component tái sử dụng (SearchForm, PropertyCard, ...)
  property/           # Trang chi tiết bất động sản
  insights/           # Trang chi tiết bài viết
lib/                  # data, types, filters, motion, favorites, navigation
public/images/        # Ảnh local dùng cho toàn site
```

## Ghi chú

- Form liên hệ/newsletter là **mock phía client** (chưa nối backend/email service).
- Dữ liệu bất động sản/bài viết là dữ liệu mẫu tĩnh trong `lib/data.ts`.
- Ảnh được tải về và phục vụ local từ `public/images/`.
