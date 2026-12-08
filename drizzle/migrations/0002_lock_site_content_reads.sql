DROP POLICY IF EXISTS "public read site content" ON public.site_content;
REVOKE SELECT ON public.site_content FROM anon, authenticated;
CREATE POLICY "deny direct site_content reads" ON public.site_content FOR SELECT TO anon, authenticated USING (false);
GRANT ALL ON public.site_content TO service_role;