CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
GRANT SELECT, INSERT, DELETE ON public.contact_submissions TO service_role;

CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);