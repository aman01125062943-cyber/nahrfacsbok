'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { PlusCircle, Calendar, Send, Trash2, Facebook, Bell } from 'lucide-react';

interface Post {
  id: string;
  content: string;
  scheduled_at: string;
  status: 'pending' | 'published' | 'failed';
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setPosts(data);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('posts').insert([
      { content, scheduled_at: date || new Date().toISOString(), status: 'pending' }
    ]);

    if (!error) {
      setContent('');
      setDate('');
      fetchPosts();
    }
    setLoading(false);
  }

  async function deletePost(id: string) {
    const { error } = await supabase.from('posts').delete().match({ id });
    if (!error) fetchPosts();
  }

  return (
    <div className="container">
      <header>
        <div>
          <h1>تذكيرات الفيسبوك</h1>
          <p style={{ color: 'var(--text-muted)' }}>إدارة وجدولة منشوراتك بذكاء</p>
        </div>
        <div className="btn btn-primary">
          <Facebook size={20} />
          ربط الحساب
        </div>
      </header>

      <main>
        <div className="glass-card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PlusCircle className="text-primary" /> إضافة منشور جديد
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>محتوى المنشور</label>
              <textarea 
                rows={4} 
                placeholder="ماذا تريد أن تنشر؟"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="input-group">
                <label>توقيت النشر (اختياري)</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="datetime-local" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '1.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  <Send size={18} />
                  {loading ? 'جاري الحفظ...' : 'جدولة المنشور'}
                </button>
              </div>
            </div>
          </form>
        </div>

        <section>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell className="text-primary" /> المنشورات المجدولة
          </h2>
          <div className="grid">
            {posts.length === 0 ? (
              <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: var(--text-muted) }}>
                لا توجد منشورات حالياً. ابدأ بإضافة أول منشور!
              </p>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="post-card glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span className={`status-badge status-${post.status}`}>
                      {post.status === 'pending' ? 'قيد الانتظار' : 'تم النشر'}
                    </span>
                    <button onClick={() => deletePost(post.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>{post.content}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <Calendar size={14} />
                    {new Date(post.scheduled_at).toLocaleString('ar-EG')}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <style jsx>{`
        .text-primary { color: var(--primary); }
      `}</style>
    </div>
  );
}
