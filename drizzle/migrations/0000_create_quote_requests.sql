CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  zip_code text NOT NULL,
  insurance_type text NOT NULL,
  message text,
  source_page text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX quote_requests_created_at_idx ON public.quote_requests (created_at DESC);
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No public access to quote requests" ON public.quote_requests FOR SELECT TO authenticated USING (false);