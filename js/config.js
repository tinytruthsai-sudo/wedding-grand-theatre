/* ------------------------------------------------------------------
   THE WEDDING GRAND THEATRE · site configuration
   Edit these values for a real couple. Nothing here costs money.
------------------------------------------------------------------- */
window.WGT_CONFIG = {
  /* RSVP collection.
     ""            -> preview mode: replies stay on the guest's device and can be sent on WhatsApp.
     Web3Forms     -> "https://api.web3forms.com/submit" and set rsvpAccessKey (free tier).
     Formspree     -> "https://formspree.io/f/xxxxxxx" (free tier).                         */
  rsvpEndpoint: "",
  rsvpAccessKey: "",

  /* Host WhatsApp number in international format without "+" (e.g. "923001234567").
     Empty = WhatsApp opens and the guest chooses who to send the reply to. */
  hostWhatsApp: "",

  /* Countdown target: Baraat, 13 March 2027, 7:00 PM Pakistan Standard Time (UTC+5, no DST). */
  countdownTargetUTC: "2027-03-13T14:00:00Z",

  /* Public URL. Leave empty to use the page's own address (correct once deployed). */
  publicUrl: "https://tinytruthsai-sudo.github.io/wedding-grand-theatre/"
};
