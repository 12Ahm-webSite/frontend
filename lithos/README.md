# Lithos

مشروع واجهة أمامية مبني بـ React + TypeScript + Vite.

## نظرة عامة

هذا المشروع هو قالب جاهز للتطوير باستخدام Vite، مع دعم لـ React و TypeScript و Tailwind CSS، وتكوين أساسي لـ ESLint.

## كيفية التثبيت

1. افتح الطرفية في مجلد المشروع `lithos`.
2. ثبت الحزم باستخدام:

```bash
npm install
```

3. شغل المشروع في وضع التطوير:

```bash
npm run dev
```

4. افتح المتصفح على العنوان الذي يظهر في الطرفية، عادةً:

```bash
http://localhost:5173
```

## أوامر مهمة

- `npm install` - تثبيت الاعتماديات
- `npm run dev` - تشغيل سيرفر التطوير
- `npm run build` - بناء المشروع للإنتاج
- `npm run preview` - معاينة نسخة الإنتاج محليًا

## هيكل المشروع

- `src/` - ملفات مصدر التطبيق
- `src/components/` - مكونات React القابلة لإعادة الاستخدام
- `src/pages/` - صفحات التطبيق
- `src/assets/` - الصور والملفات الثابتة
- `src/i18n/` - ملفات الترجمة والدعم متعدد اللغات
- `vite.config.ts` - تكوين Vite
- `eslint.config.js` - تكوين ESLint
- `tsconfig.json` - تكوين TypeScript

## ملاحظات

يمكن تضمين قواعد ESLint إضافية أو تثبيت إضافات مثل `eslint-plugin-react-x` و `eslint-plugin-react-dom` إذا كنت تريد تحسين التحقق من جودة الكود.

## روابط مفيدة

- [Vite](https://vitejs.dev)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
