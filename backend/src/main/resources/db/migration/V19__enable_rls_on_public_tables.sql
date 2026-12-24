-- =========================================================================
-- Fairmacs KMS Database Migration: V19
-- Description: Enable Row Level Security (RLS) on public tables flagged by
--              Supabase Security Advisor (default-deny for PostgREST roles;
--              Spring Boot JDBC postgres role bypasses RLS).
-- System: Spring Boot 3.2.x / Supabase PostgreSQL
-- =========================================================================

ALTER TABLE public.employee_import_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.zoho_oauth_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_personal_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employment_status_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employment_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_acknowledgements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policy_audit_logs ENABLE ROW LEVEL SECURITY;
