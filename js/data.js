/* Content for THE WEDDING GRAND THEATRE (fictional demo identities). */
window.WGT_DATA = (function () {
  const couple = {
    groom: { en: "Ayaan Malik", ur: "ایان ملک" },
    bride: { en: "Zoya Ahmed", ur: "زویا احمد" },
    groomParents: { en: "Mr. & Mrs. Tariq Malik", ur: "جناب و بیگم طارق ملک" },
    brideParents: { en: "Mr. & Mrs. Imran Ahmed", ur: "جناب و بیگم عمران احمد" }
  };

  /* All times are Pakistan Standard Time (UTC+5). */
  const events = [
    {
      id: "dholki", act: "I", n: 1, name: "Dholki Night", ur: "ڈھولکی",
      date: "2027-03-08", start: "19:00", end: "23:00",
      venue: "The Music Courtyard, Lahore",
      dress: { en: "Traditional festive attire", ur: "روایتی تہواری لباس" },
      msg: {
        en: "The first beat of our celebration. Come and sing with us around the dholki, an evening of old songs, laughter and family gathered close.",
        ur: "ہماری خوشیوں کی پہلی تھاپ۔ ڈھولکی کے گرد پرانے گیتوں، قہقہوں اور اپنوں کی محفل میں شامل ہوں۔"
      },
      tag: "The Overture of Rhythm", light: "#ffb347", accent: "#f2a71b"
    },
    {
      id: "mayun", act: "II", n: 2, name: "Mayun", ur: "مایوں",
      date: "2027-03-09", start: "17:00", end: "21:00",
      venue: "The Saffron Garden, Lahore",
      dress: { en: "Yellow and traditional attire", ur: "پیلا اور روایتی لباس" },
      msg: {
        en: "Dressed in saffron and marigold, we gather for ubtan, blessings and the tender rituals our elders have kept for generations.",
        ur: "زعفرانی رنگوں اور گیندے کے پھولوں میں، اُبٹن، دعاؤں اور بزرگوں کی رسموں کے لیے ہمارے ساتھ شامل ہوں۔"
      },
      tag: "A Garden of Saffron", light: "#ffd54a", accent: "#e8b10f"
    },
    {
      id: "mehndi", act: "III", n: 3, name: "Mehndi", ur: "مہندی",
      date: "2027-03-10", start: "19:00", end: "23:59",
      venue: "The Peacock Pavilion, Lahore",
      dress: { en: "Colourful traditional attire", ur: "رنگ برنگا روایتی لباس" },
      msg: {
        en: "Henna, colour, dance and song. Bring your brightest outfit and your best moves for a night under the parasols.",
        ur: "مہندی، رنگ، رقص اور گیت۔ اپنے سب سے رنگین لباس اور خوشیوں کے ساتھ تشریف لائیں۔"
      },
      tag: "The Peacock Pavilion", light: "#2bd3c6", accent: "#e0307a"
    },
    {
      id: "nikah", act: "IV", n: 4, name: "Nikah", ur: "نکاح",
      date: "2027-03-12", start: "11:00", end: "13:00",
      venue: "The Ivory Garden Hall, Lahore",
      dress: { en: "Elegant formal attire", ur: "باوقار رسمی لباس" },
      msg: {
        en: "With gratitude to Allah, our families request the honour of your presence and your prayers as Ayaan and Zoya are joined in Nikah.",
        ur: "اللہ کے شکر کے ساتھ، ہمارے خاندان ایان اور زویا کے نکاح کے موقع پر آپ کی موجودگی اور دعاؤں کے متمنی ہیں۔"
      },
      tag: "A Sacred Promise", light: "#fff3da", accent: "#c9a96a"
    },
    {
      id: "baraat", act: "V", n: 5, name: "Baraat", ur: "بارات",
      date: "2027-03-13", start: "19:00", end: "23:00",
      venue: "The Grand Celebration Hall, Lahore",
      dress: { en: "Formal traditional attire", ur: "رسمی روایتی لباس" },
      msg: {
        en: "The grandest night of the production. Join the Malik family as the Baraat arrives with dhol and lanterns, and the Ahmed family welcome them with open arms.",
        ur: "اس جشن کی سب سے شاندار رات۔ ڈھول اور روشنیوں کے ساتھ بارات کی آمد اور احمد خاندان کے پُرتپاک استقبال میں شریک ہوں۔"
      },
      tag: "The Grand Performance", light: "#ff6a3d", accent: "#d8381f"
    },
    {
      id: "walima", act: "VI", n: 6, name: "Walima", ur: "ولیمہ",
      date: "2027-03-15", start: "19:00", end: "23:00",
      venue: "The Crystal Ballroom, Lahore",
      dress: { en: "Formal evening attire", ur: "رسمی شام کا لباس" },
      msg: {
        en: "The Malik family invite you to an elegant evening under the chandeliers to celebrate the newlyweds, Ayaan and Zoya.",
        ur: "ملک خاندان نوبیاہتا جوڑے ایان اور زویا کی خوشی میں فانوسوں تلے ایک باوقار شام میں آپ کو مدعو کرتا ہے۔"
      },
      tag: "An Evening of Crystal", light: "#bcd0ff", accent: "#d9bf8a"
    },
    {
      id: "qawwali", act: "VII", n: 7, name: "Qawwali Night", ur: "قوالی",
      date: "2027-03-16", start: "20:00", end: "23:59",
      venue: "The Mehfil Lounge, Lahore",
      dress: { en: "Traditional evening attire", ur: "روایتی شام کا لباس" },
      msg: {
        en: "We close the celebration as it began, with music. An intimate mehfil of qawwali and poetry, and gratitude for every one of you.",
        ur: "جشن کا اختتام موسیقی کے ساتھ۔ قوالی اور شاعری کی ایک خوبصورت محفل، اور آپ سب کے لیے شکرگزاری۔"
      },
      tag: "The Closing Mehfil", light: "#ffb45c", accent: "#b08d57"
    }
  ];

  const weekdays = {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    ur: ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"]
  };

  const t = {
    en: {
      programme: "Programme", skip: "Skip intro", tap_hint: "Tap the ticket to enter the theatre",
      enter_music: "Enter with music", music_on: "Playing", music_off: "Music",
      together: "Together with their families", invite: "invite you to celebrate their wedding",
      when_where: "March 2027 · Lahore, Pakistan", bismillah: "Bismillah se shuru, mohabbat ke safar ka jashn.",
      begin: "Begin the performance", next_act: "Next act", open_card: "Open invitation card",
      back_stage: "Back to the stage", days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
      until: "Until the Baraat", risen: "The curtain has risen. Thank you for celebrating with us.",
      date: "Date", time: "Time", venue: "Venue", dress: "Dress code",
      cal: "Add to Calendar", cal_g: "Google Calendar", cal_ics: "Apple / Outlook", map: "Directions",
      prologue: "Prologue", families: "The Families", story: "A Love Story", archive: "The Backstage Archive",
      rsvp: "The Reply Ticket", finale: "Curtain Call", replay: "Replay opening", act: "Act",
      closing: "May Allah bless this new journey with love, peace and barakah."
    },
    ur: {
      programme: "پروگرام", skip: "تعارف چھوڑیں", tap_hint: "تھیٹر میں داخلے کے لیے ٹکٹ کو چھوئیں",
      enter_music: "موسیقی کے ساتھ داخلہ", music_on: "جاری", music_off: "موسیقی",
      together: "اپنے اہلِ خانہ کے ہمراہ", invite: "آپ کو اپنی شادی کی خوشیوں میں شرکت کی دعوت دیتے ہیں",
      when_where: "مارچ ۲۰۲۷ · لاہور، پاکستان", bismillah: "بسم اللہ سے شروع، محبت کے سفر کا جشن",
      begin: "پیشکش کا آغاز", next_act: "اگلا حصہ", open_card: "دعوت نامہ کھولیں",
      back_stage: "اسٹیج پر واپس", days: "دن", hours: "گھنٹے", minutes: "منٹ", seconds: "سیکنڈ",
      until: "بارات میں باقی", risen: "پردہ اُٹھ چکا ہے۔ ہماری خوشیوں میں شرکت کا شکریہ۔",
      date: "تاریخ", time: "وقت", venue: "مقام", dress: "لباس",
      cal: "کیلنڈر میں شامل کریں", cal_g: "گوگل کیلنڈر", cal_ics: "ایپل / آؤٹ لک", map: "راستہ دیکھیں",
      prologue: "ابتدائیہ", families: "دونوں خاندان", story: "محبت کی کہانی", archive: "یادوں کا خزانہ",
      rsvp: "جوابی ٹکٹ", finale: "اختتامیہ", replay: "آغاز دوبارہ دیکھیں", act: "حصہ",
      closing: "اللہ اس نئے سفر کو محبت، سکون اور برکت سے نوازے۔"
    }
  };

  const gallery = [
    { src: "assets/gallery/01-haveli-rehearsal.svg", cap: "Rehearsal at the old haveli", note: "Backstage memory" },
    { src: "assets/gallery/02-first-dholki.svg", cap: "The first dholki of the season", note: "Printed keepsake" },
    { src: "assets/gallery/03-book-fair.svg", cap: "Where the story began: the Lahore book fair", note: "Theatre portrait" },
    { src: "assets/gallery/04-shalimar.svg", cap: "An evening walk at the gardens", note: "Miniature scene" },
    { src: "assets/gallery/05-mehndi-trays.svg", cap: "Mehndi trays, ready for the night", note: "Backstage memory" },
    { src: "assets/gallery/06-families.svg", cap: "The Malik and Ahmed families", note: "Theatre portrait" },
    { src: "assets/gallery/07-lanterns.svg", cap: "Lanterns for the closing mehfil", note: "Printed keepsake" },
    { src: "assets/gallery/08-the-ring.svg", cap: "The ring, kept safe until the Nikah", note: "Miniature scene" }
  ];

  return { couple, events, weekdays, t, gallery };
})();
