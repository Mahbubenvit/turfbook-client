// প্রতিটা খেলার icon ও রং (ছবি না থাকলে এই gradient দেখাই)
export const SPORTS = {
  football: { label: "Football", icon: "⚽", gradient: "from-green-500 to-green-800" },
  cricket: { label: "Cricket", icon: "🏏", gradient: "from-amber-500 to-orange-700" },
  basketball: { label: "Basketball", icon: "🏀", gradient: "from-orange-400 to-red-600" },
  tennis: { label: "Tennis", icon: "🎾", gradient: "from-lime-400 to-green-600" },
  badminton: { label: "Badminton", icon: "🏸", gradient: "from-sky-500 to-indigo-700" },
};
export const fmtHour = (h) => {
  const hh = h % 24;
  return `${hh % 12 || 12}${hh < 12 ? "am" : "pm"}`;
};

// 13 -> "1pm - 2pm"
export const fmtRange = (h) => `${fmtHour(h)} - ${fmtHour(h + 1)}`;
export const periodOf = (h) => (h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 21 ? "Evening" : "Night");
export const PERIOD_ICON = { Morning: "🌅", Afternoon: "☀️", Evening: "🌇", Night: "🌙" };
