/* ==========================================================================
   SafeSpend — Static Content & Demo Datasets
   ========================================================================== */

const SAFESPEND_DATA = {
  banks: [
    "HDFC Bank",
    "ICICI Bank",
    "SBI",
    "Axis Bank",
    "Kotak Mahindra",
    "IndusInd",
    "Bank of Baroda",
    "PNB",
    "Canara Bank",
    "IDFC First",
    "YES Bank",
  ],

  upiApps: [
    "Google Pay",
    "PhonePe",
    "Paytm",
    "CRED",
    "Amazon Pay",
    "BHIM",
    "Jupiter",
    "Fi Money",
    "Navi",
    "Slice",
    "MobiKwik",
  ],

  pipelineStages: [
    {
      cls: "SafeSpendNotificationListenerService & SafeSpendSmsReceiver",
      desc: "Captures incoming bank SMS (TRAI DLT headers) and UPI app notifications strictly on-device without uploading raw messages to any external server.",
      meta: "Android API 26–35",
    },
    {
      cls: "NotificationFilter.kt",
      desc: "Drops own-app alerts, group summaries, ongoing notifications, stale alerts, promo channels (CleverTap/MoEngage), and non-finance packages.",
      meta: "10 Unit Tests",
    },
    {
      cls: "BankParsers.kt & CategorizerEngine.kt",
      desc: "Extracts transaction amount in exact Long paise (avoiding float drift), merchant name, UPI Ref, and Account Last 4 while blocking OTPs and failed debits.",
      meta: "13 Unit Tests",
    },
    {
      cls: "TransactionMerger.kt (Coroutine Mutex)",
      desc: "Serializes DB writes behind a Mutex and merges duplicate GPay/PhonePe + Bank SMS alerts within 2 minutes into one enriched transaction.",
      meta: "Race-Free Merge",
    },
    {
      cls: "BudgetEngine.kt",
      desc: "Recalculates today’s Safe-to-Spend limit using weighted Fri–Sun multipliers, optional daily caps, tomorrow’s recalibration, and month-end trajectory.",
      meta: "9 Unit Tests",
    },
  ],

  spamItems: [
    { label: "OTP 839201 for HDFC", ok: false },
    { label: "Starbucks · ₹250 UPI", ok: true },
    { label: "50% Cashback Offer!", ok: false },
    { label: "Zepto · ₹180 Debited", ok: true },
    { label: "Txn Failed / Declined", ok: false },
  ],

  calendarStatuses: [
    "safe", "safe", "careful", "safe", "over", "safe", "safe",
    "safe", "careful", "safe", "safe", "safe", "over", "safe",
  ],

  smsPresets: [
    "Rs. 250.00 debited from a/c **4092 on 24-10-2026 at STARBUCKS INDIRANAGAR via UPI Ref 42981029381",
    "Paid ₹185.00 to BLUE TOKAI COFFEE via Google Pay UPI Ref 42981192044",
    "INR 899.00 credited to a/c XX8821 from AMAZON PAY INDIA refund UPI Ref 42989910234",
    "Your OTP for HDFC Bank txn of Rs. 4,500 is 839201. Do not share with anyone.",
    "Congrats! Unlock 50% cashback offer & pre-approved loan up to Rs. 5,00,000 today!",
  ],
};
