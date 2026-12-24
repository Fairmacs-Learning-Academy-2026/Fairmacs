-- =========================================================================
-- Fairmacs KMS Database Migration: V17
-- Description: Fix mutable search_path on prevent_policy_acknowledgement_modification()
-- System: Spring Boot 3.3.x / Supabase PostgreSQL
-- =========================================================================

ALTER FUNCTION public.prevent_policy_acknowledgement_modification()
    SET search_path = '';
