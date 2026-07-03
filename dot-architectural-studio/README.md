# DOT — استودیوی معماری

وب‌سایت سینمایی و راست‌چین (فارسی) برای یک استودیوی معماری، ساخته‌شده با **TanStack Start** (React 19 + Vite 8 + Tailwind v4).

## اجرای محلی

پیش‌نیاز: Node.js 20 یا بالاتر.

```bash
npm install
npm run dev
```

سپس مرورگر را روی آدرس نمایش‌داده‌شده باز کنید (معمولاً `http://localhost:8080`).

### سایر دستورات

```bash
npm run build       # نسخه تولید
npm run preview     # پیش‌نمایش نسخه تولید
npm run lint        # بررسی کد
npm run format      # فرمت‌بندی کد
```

## ساختار پروژه

```
src/
├── components/
│   ├── home/        # بخش‌های صفحه اصلی (Hero, Services, Stats, ...)
│   ├── layout/      # Navbar, Footer, LoadingScreen, SmoothScrollProvider
│   └── ui/          # کامپوننت‌های پایه + BrandMark (لوگوی D)
├── lib/
│   └── data.ts      # داده‌های پروژه‌ها، خدمات، آمار و مشتریان
├── routes/
│   ├── __root.tsx   # پوسته HTML، فونت‌ها، متادیتا و JSON-LD
│   └── index.tsx    # صفحه اصلی
├── styles.css       # توکن‌های طراحی برند (رنگ، تایپوگرافی، انیمیشن)
└── router.tsx
```

## تکنولوژی‌ها

- **TanStack Start** — فریم‌ورک فول‌استک React
- **Tailwind CSS v4** — استایلینگ با توکن‌های معنایی
- **Framer Motion** — انیمیشن‌های سینمایی
- **Lenis** — اسکرول نرم
- **Vazirmatn** — فونت فارسی

## نکته

این پروژه با `bun` توسعه داده شده بود؛ برای اجرا با `npm` از دستورهای بالا استفاده کنید. فایل `package-lock.json` برای پین‌کردن وابستگی‌ها اضافه شده است.
