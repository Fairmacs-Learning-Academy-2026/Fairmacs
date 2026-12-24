-- =========================================================================
-- Fairmacs KMS Database Migration: V18
-- Description: Fix mutable search_path on prevent_policy_acknowledgement_modification()
-- System: Spring Boot 3.2.x / Supabase PostgreSQL
-- =========================================================================

ALTER FUNCTION prevent_policy_acknowledgement_modification()
    SET search_path = '';
