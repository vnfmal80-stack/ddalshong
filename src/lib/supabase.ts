import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!url || !publishableKey) {
  throw new Error(
    'Supabase 환경변수가 없습니다. .env.example을 참고해 .env.local을 만들어 주세요.',
  )
}

export const supabase = createClient(url, publishableKey)
