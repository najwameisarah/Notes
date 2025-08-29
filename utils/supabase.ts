
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient, processLock } from '@supabase/supabase-js'
import 'react-native-url-polyfill/auto'

export const supabase = createClient(
  "https://ckiedddtthienbxxrbme.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNraWVkZGR0dGhpZW5ieHhyYm1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU4MjUxNjAsImV4cCI6MjA3MTQwMTE2MH0.2qvCf-sfsQnBcD0RUz-0HuEHZodrdHF8IRpMmWT4ykI"!,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      lock: processLock,
    },
  })
        