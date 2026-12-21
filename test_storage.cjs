const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY);
(async () => {
  const { data: buckets, error: getErr } = await supabase.storage.listBuckets();
  console.log('Buckets:', buckets);
  if (getErr) console.error('Get Err:', getErr);
  
  if (!buckets?.find(b => b.name === 'product-images')) {
    console.log('Creating bucket product-images...');
    const { data, error } = await supabase.storage.createBucket('product-images', { public: true });
    console.log('Create result:', data, error);
  } else {
    console.log('Bucket already exists.');
  }
})();
