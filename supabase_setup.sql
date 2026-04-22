-- إنشاء جدول المنشورات والتذكيرات
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT CHECK (status IN ('pending', 'published', 'failed')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- تفعيل سياسات الوصول لضمان الأمان
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- السماح بالوصول العام للقراءة والكتابة (لأغراض التطوير)
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'posts' AND policyname = 'Allow public access'
    ) THEN
        CREATE POLICY "Allow public access" ON posts FOR ALL USING (true);
    END IF;
END $$;
