# Input Validation (React)

این پروژه یک تمرین ساده برای **پیاده‌سازی ولیدیشن در فرم‌های React** است.  
بخشی از ساختار و کد از قبل آماده بود و بخش مربوط به **کامپوننت Input** و منطق ولیدیشن توسط من تکمیل شد.

---

## 📂 ساختار پروژه
input-validation
├── public
│ ├── favicon.ico
│ └── index.html
├── src
│ ├── tests # تست‌ها
│ │ └── sample.test.js
│ ├── App.js # استفاده از کامپوننت Input
│ ├── index.css
│ ├── index.js
│ ├── input.js # 👈 پیاده‌سازی کامپوننت Input + validation
│ └── validators.js # توابع مربوط به ruleهای ولیدیشن
├── package-lock.json
└── package.json


---

## ✨ ویژگی‌ها
- پشتیبانی از انواع ولیدیشن‌ها:
  - `REQUIRE` → فیلد الزامی  
  - `MINLENGTH` و `MAXLENGTH`  
  - `MIN` و `MAX` (اعداد)  
  - `EMAIL` (ساختار ایمیل)  
- نمایش خطا:
  - در اولین **focus** هیچ خطایی نمایش داده نمی‌شود.
  - بعد از اولین **blur** اگر خطا وجود داشته باشد نمایش داده می‌شود.
  - دفعات بعدی با هر تغییر مقدار، خطا در همان لحظه نمایش داده می‌شود.
- اضافه شدن کلاس `form-input--invalid` به فیلدهای نامعتبر.
- تست‌نویسی با **React Testing Library** برای اطمینان از صحت عملکرد.

---
