-- =========================================================================
-- Fairmacs KMS Database Migration: V19
-- Description: Enable Row Level Security (RLS) on public tables flagged by
--              Supabase Security Advisor (default-deny for PostgREST roles;
--              Spring Boot JDBC postgres role bypasses RLS).
-- System: Spring Boot 3.2.x / Supabase PostgreSQL
-- =========================================================================

ALTER TABLE employee_import_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE zoho_oauth_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_personal_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE employment_status_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE employment_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_acknowledgements ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_audit_logs ENABLE ROW LEVEL SECURITY;
