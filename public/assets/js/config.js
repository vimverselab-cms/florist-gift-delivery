/* config.js: the only file you need to edit for business settings. */
'use strict';
const CONFIG = {
  brandName: "Papri & Co.",
  tagline: "Cut this morning. Wrapped by hand.",
  refPrefix: "FL",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I would like to send flowers",
  currency: "৳",
  contact: { phone: "01817807594", email: "hello@papri.example", address: "Shop 5, Road 27, Dhanmondi, Dhaka 1209", hours: "Every day, 9:00–21:00" },
  delivery: {
    maxDaysAhead: 30,
    prepHours: 2,                          // a slot closes this many hours before it ends
    slots: ["10:00–14:00", "14:00–18:00", "18:00–21:00"],
    /* minDays: 0 = same day is possible before the cut-off, 1 = next day at the earliest */
    zones: [
      { id: "dhaka", label: "Inside Dhaka", fee: 100, cutoff: "16:00", minDays: 0, eta: "Same day", areas: ["Dhanmondi", "Gulshan", "Banani", "Baridhara", "Bashundhara", "Mirpur", "Mohammadpur", "Uttara", "Motijheel", "Wari", "Khilgaon", "Badda", "Tejgaon", "Lalmatia"] },
      { id: "suburb", label: "Dhaka suburbs", fee: 200, cutoff: "12:00", minDays: 0, eta: "Same day or next morning", areas: ["Savar", "Tongi", "Gazipur", "Narayanganj", "Keraniganj", "Purbachal"] },
      { id: "outside", label: "Outside Dhaka, by courier", fee: 350, cutoff: "16:00", minDays: 1, eta: "Next day, 24 to 48 hours", areas: ["Chattogram", "Sylhet", "Rajshahi", "Khulna", "Barishal", "Rangpur", "Mymensingh", "Cumilla", "Bogura", "Cox's Bazar"] }
    ],
    notice: ""                             // for example "We are closed on 21 February". Shown on the delivery page.
  },
  builder: { minStems: 9, maxStems: 60, step: 3, cardFee: 0, noteMaxChars: 180 },
  payments: { bkash: "01XXXXXXXXX", nagad: "01XXXXXXXXX", bank: "Sample Bank, account 0000 0000 0000" },
  storageKeys: { cart: "fl.cart.v1", recipients: "fl.recipients.v1", sender: "fl.sender.v1", recipe: "fl.recipe.v1", recent: "fl.recent.v1", history: "fl.history.v1", tip: "fl.tip.v1", theme: "fl.theme.v1" }
};
