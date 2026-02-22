my-nextjs-project/
├─ public/ ← ملفات ثابتة يمكن الوصول إليها مباشرة
│ ├─ images/
│ └─ favicon.ico
├─ src/
│ ├─ app/ ← App Router (Next.js 13+)
│ │ ├─ layout.tsx ← Layout عام لكل الصفحات
│ │ └─ page.tsx ← صفحة رئيسية إذا تستخدم App Router
│ ├─ pages/ ← Pages Router (إذا تحتاج صفحات تقليدية)
│ │ └─ api/ ← API Routes (Next.js)
│ ├─ components/ ← مكونات React قابلة لإعادة الاستخدام
│ │ └─ Button.tsx
│ ├─ styles/ ← ملفات CSS و Tailwind
│ │ ├─ globals.css
│ │ └─ tailwind.css
│ ├─ hooks/ ← Hooks مخصصة
│ │ └─ useAuth.ts
│ ├─ lib/ ← الكود المساعد (API clients، Configs)
│ │ └─ api.ts
│ ├─ utils/ ← دوال مساعدة عامة (helper functions)
│ │ └─ formatDate.ts
│ ├─ models/ ← TypeScript interfaces و Types للـ Data
│ │ └─ User.ts
│ ├─ schemas/ ← Schema للـ Validation أو DB
│ │ └─ user.schema.ts
│ ├─ types/ ← تعريف أنواع TypeScript العامة
│ │ └─ index.d.ts
│ └─ context/ ← React Context Providers
│ └─ AuthContext.tsx
├─ node_modules/
├─ package.json
├─ tsconfig.json ← إعدادات TypeScript
├─ tailwind.config.js
├─ next.config.js
└─ .gitignore


المجلد	الاستخدام
types/	وضع TypeScript types و interfaces عامة يمكن استيرادها في كل المشروع.
models/	تعريف نماذج البيانات التي تمثل الكائنات في التطبيق، غالبًا Interfaces أو Classes.
schemas/	Validation schemas للـ forms أو الـ DB (مثلاً Zod أو Yup).
hooks/	Custom React Hooks لإعادة استخدام المنطق بين المكونات (مثلاً useAuth، useFetch).
lib/	كود مساعد عام مثل API clients، إعدادات axios، أو Firebase.
utils/	Functions صغيرة عامة، مثل تحويل التاريخ، تنسيق النص، أو العمليات الحسابية.
context/	React Context Providers لمشاركة البيانات بين المكونات (مثل Auth أو Theme).
components/	مكونات UI قابلة لإعادة الاستخدام (Buttons, Navbar, Modals).
pages/	صفحات الموقع أو API Routes.
app/	App Router لتحديد Layouts مشتركة وProviders في Next.js 13+.
styles/	CSS عام و Tailwind.