import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://tpjomlmibetckgieszio.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwam9tbG1pYmV0Y2tnaWVzemlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxMDcxMzgsImV4cCI6MjA2OTY4MzEzOH0.qyuNeVlD6zj1gU5ub7nFMEl6G0FSKf9P9lYRJNcJw2g';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});