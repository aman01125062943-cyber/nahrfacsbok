# مشروع تذكيرات ومنشورات الفيسبوك 🚀

مشروع احترافي مبني باستخدام **Next.js** و **Supabase** وجاهز للنشر على **Vercel**.

## 🛠️ المتطلبات التقنية:
- **Frontend:** Next.js 14 (App Router)
- **Database:** Supabase (PostgreSQL)
- **Styling:** Vanilla CSS (Premium Glassmorphism Design)
- **Icons:** Lucide React

## 🚀 خطوات التشغيل:

### 1. إعداد قاعدة البيانات (Supabase):
1. اذهب إلى [Supabase](https://supabase.com/) وأنشئ مشروعاً جديداً.
2. في قسم **SQL Editor**، قم بتشغيل الكود التالي لإنشاء جدول المنشورات:
```sql
create table posts (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  scheduled_at timestamp with time zone default now(),
  status text check (status in ('pending', 'published', 'failed')) default 'pending',
  created_at timestamp with time zone default now()
);

-- تفعيل سياسات الوصول (RLS) للوصول العام (لأغراض التجربة)
alter table posts enable row level security;
create policy "Allow public access" on posts for all using (true);
```

### 2. إعداد البيئة المحلية:
1. قم بنسخ ملف `.env.example` إلى ملف جديد باسم `.env.local`.
2. ضع روابط الـ URL والـ API Key الخاصة بمشروعك في Supabase.

### 3. التشغيل:
```bash
npm install
npm run dev
```

## 🌐 النشر على Vercel:
1. ارفع المشروع على **GitHub**.
2. اذهب إلى [Vercel](https://vercel.com/) واعمل Import للمستودع.
3. أضف متغيرات البيئة (Environment Variables) في إعدادات Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. اضغط **Deploy**.

مبروك! مشروعك الآن يعمل سحابياً. 🎉
