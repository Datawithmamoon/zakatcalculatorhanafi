CREATE TABLE public.article_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name_en text NOT NULL,
  name_ur text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ur text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.article_categories TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.article_categories TO authenticated;
GRANT ALL ON public.article_categories TO service_role;
ALTER TABLE public.article_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read article categories" ON public.article_categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage article categories" ON public.article_categories FOR ALL TO authenticated USING (private.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (private.has_role(auth.uid(), 'admin'::app_role));
CREATE TRIGGER article_categories_touch_updated_at BEFORE UPDATE ON public.article_categories FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.article_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name_en text NOT NULL,
  name_ur text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.article_tags TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.article_tags TO authenticated;
GRANT ALL ON public.article_tags TO service_role;
ALTER TABLE public.article_tags ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read article tags" ON public.article_tags FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage article tags" ON public.article_tags FOR ALL TO authenticated USING (private.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (private.has_role(auth.uid(), 'admin'::app_role));
CREATE TRIGGER article_tags_touch_updated_at BEFORE UPDATE ON public.article_tags FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title_en text NOT NULL,
  title_ur text NOT NULL DEFAULT '',
  seo_title_en text NOT NULL DEFAULT '',
  seo_title_ur text NOT NULL DEFAULT '',
  excerpt_en text NOT NULL DEFAULT '',
  excerpt_ur text NOT NULL DEFAULT '',
  seo_description_en text NOT NULL DEFAULT '',
  seo_description_ur text NOT NULL DEFAULT '',
  body_en text NOT NULL DEFAULT '',
  body_ur text NOT NULL DEFAULT '',
  category_id uuid REFERENCES public.article_categories(id) ON DELETE SET NULL,
  featured_image_path text NOT NULL DEFAULT '',
  featured_image_alt_en text NOT NULL DEFAULT '',
  featured_image_alt_ur text NOT NULL DEFAULT '',
  author_id uuid,
  author_name_en text NOT NULL DEFAULT '',
  author_name_ur text NOT NULL DEFAULT '',
  references_en text NOT NULL DEFAULT '',
  references_ur text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled')),
  scheduled_at timestamptz,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.articles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.articles TO authenticated;
GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read published or due articles" ON public.articles FOR SELECT TO anon, authenticated USING (
  (status = 'published' AND published_at IS NOT NULL AND published_at <= now())
  OR (status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= now())
);
CREATE POLICY "Admins manage articles" ON public.articles FOR ALL TO authenticated USING (private.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (private.has_role(auth.uid(), 'admin'::app_role));
CREATE INDEX articles_publication_idx ON public.articles (status, published_at, scheduled_at);
CREATE INDEX articles_category_idx ON public.articles (category_id);
CREATE TRIGGER articles_touch_updated_at BEFORE UPDATE ON public.articles FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.article_tag_assignments (
  article_id uuid NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  tag_id uuid NOT NULL REFERENCES public.article_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);
GRANT SELECT ON public.article_tag_assignments TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.article_tag_assignments TO authenticated;
GRANT ALL ON public.article_tag_assignments TO service_role;
ALTER TABLE public.article_tag_assignments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read tags on public articles" ON public.article_tag_assignments FOR SELECT TO anon, authenticated USING (
  EXISTS (
    SELECT 1 FROM public.articles a
    WHERE a.id = article_id
      AND ((a.status = 'published' AND a.published_at IS NOT NULL AND a.published_at <= now())
        OR (a.status = 'scheduled' AND a.scheduled_at IS NOT NULL AND a.scheduled_at <= now()))
  )
);
CREATE POLICY "Admins manage article tag assignments" ON public.article_tag_assignments FOR ALL TO authenticated USING (private.has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (private.has_role(auth.uid(), 'admin'::app_role));

ALTER TABLE public.app_settings
  ADD COLUMN ads_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN adsense_publisher_id text NOT NULL DEFAULT '',
  ADD COLUMN ads_top_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN ads_top_slot_id text NOT NULL DEFAULT '',
  ADD COLUMN ads_bottom_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN ads_bottom_slot_id text NOT NULL DEFAULT '',
  ADD COLUMN ad_consent_required boolean NOT NULL DEFAULT true;