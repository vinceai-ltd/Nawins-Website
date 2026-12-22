export const CONTACTS_CONFIG = {
  phones: {
    india: {
      display: "+91 99437 38177",
      telHref: "tel:+919943738177",
      e164: "+919943738177",
      waDigits: "919943738177",
      waBaseUrl: "https://wa.me/919943738177",
      label: "India Office",
      location: "Tiruchengode, Tamil Nadu, India",
      timezone: "Asia/Kolkata",
      hours: "Mon–Sat, 9:00 AM – 6:00 PM IST",
    },
    uk: {
      display: "+44 77780 99414",
      telHref: "tel:+447778099414",
      e164: "+447778099414",
      waDigits: "447778099414",
      waBaseUrl: "https://wa.me/447778099414",
      label: "United Kingdom Office",
      location: "London, United Kingdom",
      timezone: "Europe/London",
      hours: "Mon–Fri, 9:00 AM – 5:30 PM GMT",
    },
  },
  offices: {
    india: {
      name: "India Office",
      city: "Tiruchengode, Tamil Nadu, India",
      address:
        "No 59/3 - 13/4, 3rd Floor, HDFC Bank Upstairs, Marappa Gounder Plaza, West Car Street, Tiruchengode, Namakkal, Tamil Nadu – 637211, India",
      shortAddress: "Tiruchengode, Tamil Nadu, India",
      mapUrl: "https://maps.app.goo.gl/6vQP9QaPtvaMpx1A8",
    },
    uk: {
      name: "United Kingdom Office",
      city: "London, United Kingdom",
      address: "London, United Kingdom",
      shortAddress: "London, United Kingdom",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/nawins-education/",
    instagram: "https://www.instagram.com/nawins_education/",
    facebook: "https://www.facebook.com/profile.php?id=61590763943705",
    x: "https://www.x.com/nawinseducation/",
    whatsappCommunity: "https://chat.whatsapp.com/Bqy00y2F3qX1jNQLMJmi0P",
  },
  calendarBookingUrl:
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ25CqKjdcao9zckdQXO71Cbvd4PY8330aKP3Bi2mUHeeuPdrR35_CIXi2gEOH5t8nSdQm54IAEN",
} as const;
