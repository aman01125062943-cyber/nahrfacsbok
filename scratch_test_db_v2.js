
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://fwsoflqhegxbidnxmiqm.supabase.co';
const supabaseAnonKey = 'sb_publishable_-yzynuWK0hpFarHsn02IjA_tfyJABJf';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  console.log('Testing connection to:', supabaseUrl);
  try {
    const { data, error } = await supabase.from('posts').select('*').limit(1);
    if (error) {
      console.error('Connection failed:', error.message);
    } else {
      console.log('Success! Connected to cloud database.');
      console.log('Found', data.length, 'posts.');
    }
  } catch (err) {
    console.error('Unexpected error:', err.message);
  }
}

test();
