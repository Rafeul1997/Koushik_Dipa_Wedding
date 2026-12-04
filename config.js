const WEDDING_CONFIG = {
  groom: {
    fullName: "KOUSHIK NASKAR",
    shortName: "Groom",
    parents: "Son of Smt. BHARTI NASKAR & Sri SANTU NASKAR",
    address: "Kolkata, West Bengal"
  },
  bride: {
    fullName: "DIPA MONDAL",
    shortName: "Bride",
    parents: "Daughter of Smt. CHITRA MONDAL & Sri KHOKON MONDAL",
    address: "Kolkata, West Bengal"
  },
  weddingDate: {
    dayOfWeek: "WEDNESDAY",
    displayDate: "24 February 2027",
    // ISO Format for Countdown Timer & Calendar: YYYY-MM-DDTHH:MM:SS
    isoTarget: "2027-02-14T19:00:00"
  },
  events: [
    {
      icon: "🌼",
      title: "Gaye Holud & Mehendi",
      date: "22 February 2027",
      time: "10:30 AM Onwards",
      venue: "Bride & Groom's Residence"
    },
    {
      icon: "🔥",
      title: "Shubho Bibaho (Wedding)",
      date: "22 February 2027",
      time: "7:00 PM Onwards",
      venue: "Bride's Residence"
    },
    {
      icon: "🥂",
      title: "Preeti Bhoj (Reception)",
      date: "24 February 2027",
      time: "6:00 PM Onwards",
      venue: "Groom's Residence"
    }
  ],
  venue: {
    name: "Groom's Residence",
    address: "Dakshin Gobindapur, Sonarpur, South 24 Paraganas, Kolkata, West Bengal 700001",
    googleMapsUrl: "https://maps.app.goo.gl/KBc7XMENmDcKbRZG7",
    // Google Maps -> Share -> Embed a map -> copy the iframe src URL
    embedIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.2168964497!2d88.26495015!3d22.53556495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908f667%3A0x43e330e68f6c2cbc!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000"
  },
  // WhatsApp number (with country code, no '+' or spaces) to receive RSVPs
  rsvpWhatsAppNumber: "918777236918"
};
