// ═══════════════════════════════════════════════
// 21 DAY CHALLENGE — SHARED COHORT CONFIG
// Update THIS FILE ONLY when the cohort changes.
// All pages (main challenge page, checkout-97, checkout-147,
// 21dc-offer) read from window.SS_COHORT instead of hardcoding
// their own copies of these values.
// ═══════════════════════════════════════════════
window.SS_COHORT = {
  // Google Sheet that tracks participants (Client Mastersheet / 21DC tracking)
  SHEET_ID: '1QWWYn5_SgwCOPaFtq_7CV-WsVnrtmwjUoXPFm7gVM7A',
  SHEET_GID: '0',

  // PUBLIC counter sheet used by the live spots counter on the challenge pages.
  // It only mirrors the "Challenge Month" column (via IMPORTRANGE) as text
  // 'YYYY-MM-DD', so no participant names/emails are exposed. Must be shared
  // "Anyone with the link: Viewer". The private tracking sheet above is NOT public.
  COUNTER_SHEET_ID: '1XfLwkr61RVc5SssHdLf-aRJJ30-_bRtKLqALNLb25IQ',
  COUNTER_SHEET_GID: '0',

  // Date literal matching the "Challenge Month" column (AJ) for the CURRENT cohort.
  // Format must stay 'YYYY-MM-01' (matched as text against the public counter sheet).
  CHALLENGE_MONTH_DATE: '2027-01-01',

  // Spot counts / pricing tiers
  TOTAL_SPOTS: 60,
  TIER_1_LIMIT: 30,
  PRICE_TIER_1: 97,
  PRICE_TIER_2: 147,

  // Checkout destinations
  LINK_97: 'https://strongstandard.com/21-day-challenge/checkout-97/',
  LINK_147: 'https://strongstandard.com/21-day-challenge/checkout-147/',

  // Key dates for this cohort (format 'YYYY-MM-DD'). Used by the affiliate
  // portal to show start/end/kickoff-call dates — keep these in sync with
  // the dates written on the challenge page and the kickoff/closing call
  // registration pages.
  REGISTRATION_CLOSE_DATE: '2027-01-02', // last day to register (until 11:59 PM ET). Updated by the Launch Checklist (day before Kickoff). Used by the waitlist page.
  CHALLENGE_START_DATE: '2027-01-04',
  CHALLENGE_END_DATE: '2027-01-24',
  KICKOFF_CALL_DATE: '2027-01-03',
  KICKOFF_CALL_TIME: '10:00 AM ET',
  CLOSING_CALL_DATE: '2027-01-25',
  CLOSING_CALL_TIME: '6:30 PM ET'
};
