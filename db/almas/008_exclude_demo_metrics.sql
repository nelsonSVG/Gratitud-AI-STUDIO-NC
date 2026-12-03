-- Exclude the three historical preview rows without deleting payment records.
CREATE OR REPLACE VIEW admin_metrics AS
SELECT
  (SELECT count(*) FROM analytics_events WHERE kind = 'page_view') AS page_views,
  (SELECT count(*) FROM course_payment_attempts WHERE reference NOT IN ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado')) AS checkout_started,
  (SELECT count(*) FROM course_payment_attempts WHERE status = 'APPROVED' AND reference NOT IN ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado')) AS payments_approved,
  (SELECT count(*) FROM course_payment_attempts WHERE status = 'DECLINED' AND reference NOT IN ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado')) AS payments_declined,
  (SELECT coalesce(sum(amount_in_cents), 0) FROM course_payment_attempts WHERE status = 'APPROVED' AND reference NOT IN ('magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado')) AS revenue_in_cents,
  (SELECT count(*) FROM leads_arcano) AS arcano_leads;
