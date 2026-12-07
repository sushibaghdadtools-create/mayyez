/* ============================================================
   MAYYEZ | ميّز — Live demo configuration
   Edit only this file. The page reads everything from here.
   Leave a value as "" to disable that action: the page shows
   an "unavailable" message instead of a button or QR code.
   ============================================================ */
window.MAYYEZ_DEMO_CONFIG = {

  /* ---------- Points programme | النقاط ---------- */
  POINTS_APPLE_URL: "",      // registration link that adds the card to Apple Wallet
  POINTS_GOOGLE_URL: "",     // registration link that adds the card to Google Wallet
  POINTS_SHARED_URL: "https://loyalty.oppairaq.com/enrollment?merchant_uuid=44807433-e78b-40d0-81ba-bc5a3c226d74",     // optional: one link for both, if the provider detects the device itself
  POINTS_MERCHANT_URL: "https://loyalty.oppairaq.com/merchant/s/44807433-e78b-40d0-81ba-bc5a3c226d74/",   // test merchant / scanner interface for the points card

  /* ---------- Stamps programme | الأختام ---------- */
  STAMPS_APPLE_URL: "",
  STAMPS_GOOGLE_URL: "",
  STAMPS_SHARED_URL: "https://loyalty.oppairaq.com/enrollment?merchant_uuid=0f5d8c49-0891-46c8-9eb3-830721c46669",
  STAMPS_MERCHANT_URL: "https://loyalty.oppairaq.com/merchant/s/0f5d8c49-0891-46c8-9eb3-830721c46669/",

  MERCHANT_PIN: "1234",   // PIN shown to visitors for the test merchant scanner ("" to hide)

  /* ---------- What the provider's test environment really supports ----------
     Set to true ONLY when the external platform genuinely does it.
     The page never claims a capability that is set to false. */
  MERCHANT_CAN_SCAN: false,        // merchant can scan the customer's wallet card
  MERCHANT_PHONE_LOOKUP: false,    // merchant can find the customer by phone number
  MERCHANT_CAN_REDEEM: false,      // merchant can redeem a reward
  WALLET_LIVE_UPDATES: false,      // the wallet card updates / notifies after a change
  ISOLATED_SESSIONS: false,        // each visitor gets a private, isolated test session
  SESSION_EXPIRY_HOURS: 0,         // e.g. 72 — shown only if ISOLATED_SESSIONS is true and > 0

  /* ---------- Official wallet badges (optional) ----------
     Paste URLs of the official "Add to Apple Wallet" / "Add to Google Wallet"
     badge images (from Apple's and Google's brand guidelines) to use them
     as the add-to-wallet button. Leave "" to use the MAYYEZ button. */
  APPLE_BADGE_AR: "",
  APPLE_BADGE_EN: "",
  GOOGLE_BADGE_AR: "",
  GOOGLE_BADGE_EN: "",

  /* ---------- Conversion ---------- */
  LAUNCH_URL: "https://wa.me/9647866500095?text=%D9%87%D9%84%D8%A7%D8%8C%20%D8%AD%D8%A7%D8%A8%20%D8%A3%D8%B7%D9%84%D9%82%20%D8%A8%D8%B1%D9%86%D8%A7%D9%85%D8%AC%20%D8%A7%D9%84%D9%88%D9%84%D8%A7%D8%A1%20%D8%A7%D9%84%D8%AE%D8%A7%D8%B5%20%D8%A8%D9%85%D8%B4%D8%B1%D9%88%D8%B9%D9%8A%20%D9%88%D9%8A%D9%91%D8%A7%20%D9%85%D9%8A%D9%91%D8%B2.",       // «أطلق برنامج الولاء الخاص بمشروعك» — e.g. https://wa.me/964XXXXXXXXXX?text=...
  BOOK_DEMO_URL: "https://wa.me/9647866500095?text=%D9%87%D9%84%D8%A7%D8%8C%20%D8%AD%D8%A7%D8%A8%20%D8%A3%D8%AD%D8%AC%D8%B2%20%D8%B9%D8%B1%D8%B6%D8%A7%D9%8B%20%D8%AA%D9%88%D8%B6%D9%8A%D8%AD%D9%8A%D8%A7%D9%8B%20%D9%84%D9%85%D9%8A%D9%91%D8%B2."     // «احجز عرضاً توضيحياً» — e.g. a booking page or WhatsApp link
};
