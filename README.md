# LIVLY ? Landing page b?t ??ng s?n cao c?p

LIVLY l? landing page gi?i thi?u n?n t?ng b?t ??ng s?n, ???c x?y d?ng b?ng Next.js (App Router) theo phong c?ch t?i gi?n, hi?n ??i, ?u ti?n h?nh ?nh ki?n tr?c v? tr?i nghi?m r? r?ng.

> Ngu?n c?m h?ng thi?t k?: [Livly ? Modern Real Estate Landing Page Design (Dribbble)](https://dribbble.com/shots/28014329-Livly-Modern-Real-Estate-Landing-Page-Design). ??y l? b?n tri?n khai g?c, kh?ng sao ch?p m? ngu?n/t?i s?n ??c quy?n c?a b?n tham chi?u.

## C?ng ngh?

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animation)
- **Lucide React** (icon)
- **React Hook Form** (validate form)
- Font: **Manrope** (heading) + **Inter** (body), t?i ?u b?ng `next/font`

## T?nh n?ng ch?nh

- 9 section theo ??ng b? c?c: Header/Nav, Hero, Explore/Categories, Featured Properties, About, Services, Testimonials, Insights, Footer/Contact.
- T?m ki?m b?t ??ng s?n (location / type / price) ??ng b? query URL.
- L?c theo danh m?c v? tr?ng th?i (For Sale / For Rent / New Listing), c? tr?ng th?i r?ng.
- L?u y?u th?ch (favorite) b?ng `localStorage`.
- Trang chi ti?t b?t ??ng s?n (`/properties/[slug]`) v? b?i vi?t insight (`/insights/[slug]`), trang 404.
- Slider testimonial, form li?n h? & newsletter c? validate.
- Responsive (desktop/tablet/mobile), animation nh?, h? tr? `prefers-reduced-motion`.

## Y?u c?u

- Node.js 18+ (khuy?n ngh? b?n LTS m?i)
- npm

## Ch?y d? ?n

```bash
# C?i dependency
npm install

# Ch?y m?i tr??ng ph?t tri?n
npm run dev

# Ki?m tra lint + type
npm run lint
npm run typecheck

# Build production
npm run build

# Ch?y b?n production
npm run start
```

M? [http://localhost:3000](http://localhost:3000) ?? xem trang.

## C?u tr?c th? m?c

```text
app/                  # App Router (layout, page, routes ??ng, globals.css)
components/
  layout/             # Header, Footer
  sections/           # C?c section trang ch?
  ui/                 # Component t?i s? d?ng (SearchForm, PropertyCard, ...)
  property/           # Trang chi ti?t b?t ??ng s?n
  insights/           # Trang chi ti?t b?i vi?t
lib/                  # data, types, filters, motion, favorites, navigation
public/images/        # ?nh local d?ng cho to?n site
```

## Ghi ch?

- Form li?n h?/newsletter l? **mock ph?a client** (ch?a n?i backend/email service).
- D? li?u b?t ??ng s?n/b?i vi?t l? d? li?u m?u t?nh trong `lib/data.ts`.
- ?nh ???c t?i v? v? ph?c v? local t? `public/images/`.
