/* LingoForge · cấu hình Supabase
   Lấy ở: Supabase Dashboard → Project Settings → API (hoặc Data API / API Keys)
   - SUPABASE_URL : Project URL, dạng https://xxxxxxxx.supabase.co
   - SUPABASE_ANON: anon / publishable key (KHÔNG dùng service_role!)
   Anon key được phép public — dữ liệu đã được bảo vệ bằng RLS trong schema.sql.
   - TURNSTILE_SITEKEY: (tuỳ chọn, khuyên dùng) site key Cloudflare Turnstile để chống bot.
     Để trống '' nếu chưa bật CAPTCHA trong Supabase → Authentication → Attack Protection. */
window.LF_CONFIG = {
  SUPABASE_URL: 'https://ijdiqobpkvrfhsdvtvjt.supabase.co/rest/v1/',
  SUPABASE_ANON: 'sb_publishable_kVYJaBGCd7KknB_G5LhtAQ_ZebVA6Gw',
  TURNSTILE_SITEKEY: ''
};
