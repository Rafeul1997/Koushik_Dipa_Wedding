const WEDDING_CONFIG = {
  groom: {
    fullName: "Friend's Groom Name",
    shortName: "Groom",
    parents: "Son of Smt. [Mother's Name] & Sri [Father's Name]",
    address: "Kolkata, West Bengal"
  },
  bride: {
    fullName: "Friend's Bride Name",
    shortName: "Bride",
    parents: "Daughter of Smt. [Mother's Name] & Sri [Father's Name]",
    address: "Kolkata, West Bengal"
  },
  weddingDate: {
    dayOfWeek: "Sunday",
    displayDate: "14 February 2027",
    // ISO Format for Countdown Timer & Calendar: YYYY-MM-DDTHH:MM:SS
    isoTarget: "2027-02-14T19:00:00"
  },
  events: [
    {
      icon: "🌼",
      title: "Gaye Holud & Mehendi",
      date: "13 February 2027",
      time: "10:30 AM Onwards",
      venue: "Bride & Groom's Residence"
    },
    {
      icon: "🔥",
      title: "Shubho Bibaho (Wedding)",
      date: "14 February 2027",
      time: "7:00 PM Onwards",
      venue: "Royal Heritage Banquet Hall"
    },
    {
      icon: "🥂",
      title: "Preeti Bhoj (Reception)",
      date: "16 February 2027",
      time: "7:30 PM Onwards",
      venue: "Grand Lotus Lawn, Kolkata"
    }
  ],
  venue: {
    name: "Royal Heritage Banquet Hall",
    address: "123 Celebration Avenue, Kolkata, West Bengal 700001",
    googleMapsUrl: "https://maps.google.com/?q=Kolkata",
    // Google Maps -> Share -> Embed a map -> copy the iframe src URL
    embedIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.2168964497!2d88.26495015!3d22.53556495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908f667%3A0x43e330e68f6c2cbc!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000"
  },
  // WhatsApp number (with country code, no '+' or spaces) to receive RSVPs
  rsvpWhatsAppNumber: "919876543210"
};
