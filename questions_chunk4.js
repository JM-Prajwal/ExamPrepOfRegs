window.DGCA_QUESTIONS.push(
  // --- RULES OF THE AIR & RIGHT OF WAY ---
  {
    id: "c4_01",
    topic: "Rules of the Air & Signals",
    q: "When two aircraft are approaching head-on (or nearly so) and there is danger of collision, each pilot shall:",
    options: [
      "Alter heading to the left",
      "Alter heading to the right",
      "Climb immediately",
      "Maintain heading and flash landing lights"
    ],
    ans: 1,
    ref: "ICAO Annex 2, 3.2.2.2",
    exp: "When approaching head-on, BOTH aircraft must alter their heading to the RIGHT.",
    trap: "If on the ground approaching head-on, both aircraft must STOP (or give way to the right if practicable)."
  },
  {
    id: "c4_02",
    topic: "Rules of the Air & Signals",
    q: "During a night flight, an observer in the cockpit sees another aircraft approaching from the FRONT RIGHT at the same altitude. Which navigation light will they see first?",
    options: [
      "Green steady light",
      "Red steady light",
      "White steady light",
      "Green flashing light"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "An aircraft coming from your right is showing you its LEFT (port) side—which carries the RED steady navigation light. And because it's on your right, YOU must give way!",
    trap: "Hook: 'Red on the Right = You have NO right of way (Give way!)'."
  },
  {
    id: "c4_03",
    topic: "Rules of the Air & Signals",
    q: "What are the VMC minima for Class 'G' airspace ABOVE 10,000 feet MSL?",
    options: [
      "1,500 m horizontally, 1,000 ft vertically from cloud, 5 km visibility",
      "1,500 m horizontally, 1,000 ft vertically from cloud, 8 km visibility",
      "1 NM horizontally, 1,000 ft vertically from cloud, 5 km visibility",
      "Clear of cloud and in sight of surface, 5 km visibility"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Table 3-1",
    exp: "At and above 10,000 ft MSL (in any airspace class where VFR is permitted), VMC requires 8 km flight visibility, 1,500 m horizontal, and 1,000 ft vertical cloud separation.",
    trap: "Below 10,000 ft = 5 km. At/Above 10,000 ft = 8 km."
  },
  {
    id: "c4_04",
    topic: "Rules of the Air & Signals",
    q: "What is the minimum height permitted for VFR flight over congested areas of cities, towns, or settlements?",
    options: [
      "500 ft above the highest obstacle within 600 m",
      "1,000 ft above the highest obstacle within a radius of 600 m",
      "1,500 ft above the highest obstacle within 1 km",
      "2,000 ft above the highest obstacle within 8 km"
    ],
    ans: 1,
    ref: "ICAO Annex 2, 4.6",
    exp: "VFR over congested areas/open-air assemblies: 1,000 ft above the highest obstacle within a 600 m radius. Elsewhere: 500 ft AGL.",
    trap: "VFR congested = 1,000 ft / 600 m. IFR non-mountainous = 1,000 ft / 8 km."
  },
  {
    id: "c4_05",
    topic: "Rules of the Air & Signals",
    q: "What is the lowest altitude permitted for acrobatic (aerobatic) flight?",
    options: ["1,000 ft AGL", "1,500 ft AGL", "2,000 ft AGL", "6,000 ft AGL"],
    ans: 2,
    ref: "Aircraft Rules / ICAO Annex 2",
    exp: "Acrobatic flight is not permitted below 2,000 ft AGL (and not over congested areas or within controlled airspace without ATC clearance).",
    trap: "Minimum acrobatic height = 2,000 ft AGL."
  },
  {
    id: "c4_06",
    topic: "Rules of the Air & Signals",
    q: "Aircraft intending to fly in formation:",
    options: [
      "Cannot fly under civil rules",
      "Can fly only during daytime",
      "Can fly only by pre-arrangement among the Pilots-in-Command (and per ATC conditions in controlled airspace)",
      "Require written permission from ICAO"
    ],
    ans: 2,
    ref: "ICAO Annex 2, 3.1.8",
    exp: "Formation flights are permitted only by pre-arrangement among the PICs of the aircraft taking part (and subject to ATS conditions in controlled airspace).",
    trap: "Look for 'prior arrangement' / 'pre-arrangement'."
  },
  {
    id: "c4_07",
    topic: "Rules of the Air & Signals",
    q: "While taxiing on the aerodrome, you receive a series of GREEN FLASHES from the control tower. This means:",
    options: [
      "Cleared for take-off",
      "Cleared to taxi",
      "Return to starting point",
      "Stop immediately"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "On the ground: Steady Green = Cleared for T/O | Flashing Green = Cleared to taxi | Steady Red = Stop | Flashing Red = Taxi clear of landing area | Flashing White = Return to starting point.",
    trap: "In the air, Flashing Green = Return for landing. On the ground, Flashing Green = Cleared to taxi."
  },
  {
    id: "c4_08",
    topic: "Rules of the Air & Signals",
    q: "A flashing RED light directed from the control tower to an aircraft IN FLIGHT means:",
    options: [
      "Give way to other aircraft and continue circling",
      "Aerodrome unsafe, do not land",
      "Return to starting point",
      "Notwithstanding previous instructions, do not land for the time being"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "In flight: Flashing Red = Aerodrome unsafe, do not land. Steady Red = Give way and continue circling. Red Pyrotechnic = Disregard previous instructions, do not land for the time being.",
    trap: "Flashing Red in flight = Aerodrome UNSAFE."
  },
  {
    id: "c4_09",
    topic: "Rules of the Air & Signals",
    q: "A horizontal RED square panel with ONE yellow diagonal displayed in the aerodrome signal area indicates:",
    options: [
      "Landings are prohibited and the prohibition is liable to be prolonged",
      "Special precautions must be observed in approaching to land or in landing",
      "Glider flying is in progress",
      "Right-hand traffic circuit is in force"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "Red square with TWO yellow diagonals (X) = Landings prohibited. Red square with ONE yellow diagonal (/) = Special precautions must be observed when approaching/landing.",
    trap: "2 diagonals (X) = Closed/Prohibited. 1 diagonal (/) = Caution / Special precautions."
  },
  {
    id: "c4_10",
    topic: "Rules of the Air & Signals",
    q: "A signalman raises an arm and hand horizontally in front of the body with fingers extended, then clenches the fist. This means:",
    options: ["Release brakes", "Engage parking brakes", "Insert
