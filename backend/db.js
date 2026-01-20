import dotenv from 'dotenv';
dotenv.config(); 

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Supabase ENV missing');
  console.log('SUPABASE_URL:', supabaseUrl);
  console.log('SUPABASE_KEY:', supabaseKey);
  process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseKey);
