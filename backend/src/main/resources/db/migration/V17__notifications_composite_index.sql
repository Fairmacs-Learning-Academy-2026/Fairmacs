-- =============================================================================
-- Fairmacs LMS — Notifications Composite Index (V17)
-- Description: Adds a composite index for unread/read notification inbox queries
--              filtered by recipient and read flag, ordered newest-first.
-- Serves NotificationRepository methods:
--   - findByRecipientIdAndReadFalseOrderByCreatedAtDesc
--   - findByRecipient_IdAndReadFalseOrderByCreatedAtDesc
--   - findFilteredNotifications (when read filter is provided)
-- =============================================================================

CREATE INDEX IF NOT EXISTS idx_notifications_recipient_read_created
    ON notifications (recipient_user_id, is_read, created_at DESC);
