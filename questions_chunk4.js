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
    options: ["Release brakes", "Engage parking brakes", "Insert chocks", "Cut engines"],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "Fingers extended → clench fist = Engage brakes. Clenched fist → extend fingers = Release brakes.",
    trap: "Clenching the fist = 'grabbing/holding' the brakes ON."
  },
  {
    id: "c4_11",
    topic: "Rules of the Air & Signals",
    q: "If an aircraft in the traffic circuit has R/T failure during daytime, how does the pilot acknowledge light signals from the tower?",
    options: [
      "By moving rudder/ailerons",
      "By rocking the wings",
      "By circling the aerodrome",
      "By flashing navigation lights"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "Acknowledgment of tower signals: In flight (Day) = Rock wings | In flight (Night) = Flash landing lights twice | On ground (Day) = Move ailerons/rudder | On ground (Night) = Flash nav lights twice.",
    trap: "In the air (day) = Rock wings. On the ground (day) = Move ailerons/rudder."
  },
  {
    id: "c4_12",
    topic: "Rules of the Air & Signals",
    q: "The reduced flight visibility down to which a helicopter is permitted to operate (in Class G, at a speed allowing it to see and avoid traffic/obstacles) is:",
    options: ["1,500 m", "1,000 m", "800 m", "500 m"],
    ans: 2,
    ref: "ICAO Annex 2 / Indian AIP",
    exp: "Helicopters may be permitted to operate in flight visibility down to 800 m (or even less if manoeuvred at a speed giving adequate opportunity to observe other traffic/obstacles).",
    trap: "800 m is the classic DGCA helicopter visibility number."
  },
  {
    id: "c4_13",
    topic: "Rules of the Air & Signals",
    q: "Anti-collision lights on an aircraft shall be:",
    options: [
      "Red lights affixed on top of the control tower",
      "Red (or white) lights visible 30° above and below the horizontal plane in all directions, switched on whenever engines are running",
      "The same as port and starboard navigation lights",
      "Switched on only between sunset and sunrise"
    ],
    ans: 1,
    ref: "ICAO Annex 2 / Annex 8",
    exp: "Anti-collision beacons are red/white lights visible in all directions (360° horizontally, ±30° vertically) and must be displayed whenever engines are running (day or night).",
    trap: "Nav lights = Night only. Anti-collision lights = Whenever engines are running (Day & Night)."
  },

  // --- WAKE TURBULENCE & OPERATIONS ---
  {
    id: "c4_14",
    topic: "ATC & Separation",
    q: "When landing behind a heavy aircraft, what is the best technique to avoid wake turbulence on final approach?",
    options: [
      "Remain below the glide path of the preceding aircraft",
      "Remain ABOVE the glide path of the preceding aircraft all the way to the threshold and touch down beyond its touchdown point",
      "Fly offset from the centreline and below the glide path",
      "Increase approach speed by 30 knots"
    ],
    ans: 1,
    ref: "ICAO Doc 4444 / Wake Turbulence",
    exp: "Wake vortices sink below the generating aircraft's flight path. Stay AT OR ABOVE the heavy aircraft's final approach path and land BEYOND its touchdown point.",
    trap: "Landing behind a heavy = Stay HIGH, land LONG."
  },
  {
    id: "c4_15",
    topic: "ATC & Separation",
    q: "When a light aircraft takes off behind a departing heavy jet on the same runway, the light aircraft should:",
    options: [
      "Rotate BEFORE the heavy jet's rotation point and climb above its flight path (or turn upwind)",
      "Rotate AFTER the heavy jet's rotation point",
      "Stay below the heavy jet's climb path",
      "Use maximum flaps and stay low"
    ],
    ans: 0,
    ref: "Wake Turbulence Procedures",
    exp: "Wake vortices begin at rotation. Rotate BEFORE the heavy jet's lift-off point and stay above its climb path (or turn upwind if cleared).",
    trap: "Take-off behind a heavy = Rotate EARLY, climb HIGH."
  },
  {
    id: "c4_16",
    topic: "ATC & Separation",
    q: "On an alternate aerodrome, a turbojet-engined aircraft must mandatorily carry final reserve fuel sufficient for flying for:",
    options: [
      "30 minutes at cruising speed",
      "30 minutes at holding speed at 1,500 ft (450 m) above aerodrome elevation",
      "45 minutes at holding speed at 1,500 ft",
      "45 minutes at cruising speed"
    ],
    ans: 1,
    ref: "ICAO Annex 6",
    exp: "Final reserve fuel: Turbojet = 30 min at holding speed at 1,500 ft above alternate (or destination if no alternate) | Piston/Propeller = 45 min.",
    trap: "Jet = 30 min (at 1,500 ft holding). Piston = 45 min."
  },
  {
    id: "c4_17",
    topic: "ATC & Separation",
    q: "At the commencement of final approach, ATC must transmit significant changes in mean surface wind. What is the significant change threshold for the mean HEADWIND component?",
    options: ["4 kt", "5 kt", "8 kt", "10 kt"],
    ans: 3,
    ref: "PANS-ATM Doc 4444",
    exp: "Significant wind component changes reported on final: Mean Headwind = 10 kt | Mean Tailwind = 2 kt | Mean Crosswind = 5 kt.",
    trap: "Headwind = 10 kt | Crosswind = 5 kt | Tailwind = 2 kt."
  },
  {
    id: "c4_18",
    topic: "ATC & Separation",
    q: "An aircraft can deviate from an ATC clearance:",
    options: [
      "As per the pilot's discretion",
      "Only in an emergency (and notify ATC as soon as possible)",
      "Whenever flying in VMC",
      "Only with the airline operator's permission"
    ],
    ans: 1,
    ref: "ICAO Annex 2, 3.6.2",
    exp: "No deviation from an ATC clearance is permitted except in an emergency requiring immediate action, in which case ATC must be notified as soon as possible.",
    trap: "Emergency authority of PIC overrides clearance, but you must tell ATC ASAP."
  },

  // --- AERODROMES, MARKINGS & LIGHTING ---
  {
    id: "c4_19",
    topic: "Aerodromes & Lights",
    q: "Taxiway markings and aircraft stand markings are painted in which colour?",
    options: ["White", "Yellow", "Red", "Blue"],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Runway markings = White. Taxiway, runway turn pad, and aircraft stand markings = Yellow. Apron safety lines = Red (or conspicuous contrasting colour).",
    trap: "Runway = White. Taxiway = Yellow."
  },
  {
    id: "c4_20",
    topic: "Aerodromes & Lights",
    q: "Taxiway EDGE lights shall be:",
    options: [
      "Fixed showing green",
      "Fixed showing blue",
      "Fixed showing yellow",
      "Flashing showing blue"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Taxiway Edge lights = Fixed BLUE. Taxiway Centreline lights = Fixed GREEN (alternating green/yellow in ILS sensitive areas).",
    trap: "Hook: 'Taxiway Edge = Blue (like water in the grass ditch on the edge)'."
  },
  {
    id: "c4_21",
    topic: "Aerodromes & Lights",
    q: "In a Precision Approach Category I lighting system, the centreline and crossbar lights shall be:",
    options: [
      "Fixed lights showing variable white",
      "Flashing lights showing variable white",
      "Fixed lights showing variable green",
      "Flashing lights showing red"
    ],
    ans: 0,
    ref: "ICAO Annex 14, Chapter 5",
    exp: "CAT I approach lighting centreline and crossbar lights are fixed lights showing variable white (intensity can be adjusted for visibility).",
    trap: "Fixed + variable white (not flashing)."
  },
  {
    id: "c4_22",
    topic: "Aerodromes & Lights",
    q: "How should a closed runway (or closed part of a runway) be marked?",
    options: [
      "With yellow and black marker boards",
      "With a white cross (X) on the surface",
      "With white chevrons on the surface",
      "With red and white stripes"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "A closed runway is marked with a WHITE cross (X). A closed taxiway is marked with a YELLOW cross (X).",
    trap: "Runway closed = White X. Taxiway closed = Yellow X."
  },
  {
    id: "c4_23",
    topic: "Aerodromes & Lights",
    q: "Which of the following describes a taxiway LOCATION sign?",
    options: [
      "White writing on a red background",
      "Yellow writing on a black background",
      "Black writing on a yellow background",
      "Red writing on a white background"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Location sign = Yellow inscription on a BLACK background (tells you which taxiway/runway you are currently on).",
    trap: "Rhyme: 'Black square, you're there!'"
  },
  {
    id: "c4_24",
    topic: "Aerodromes & Lights",
    q: "What does MEHT stand for in relation to PAPI / visual approach slope indicator systems?",
    options: [
      "Maximum Elevation Height over Terrain",
      "Minimum Eye Height over Threshold",
      "Mean Effective Height of Touchdown",
      "Minimum Entry Height for Traffic"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "MEHT is the Minimum Eye Height over Threshold—the lowest elevation of the pilot's eyes over the runway threshold when on the lowest on-slope indication of a PAPI/VASIS.",
    trap: "Eye Height over Threshold (ensures adequate wheel clearance over the threshold)."
  },
  {
    id: "c4_25",
    topic: "Aerodromes & Lights",
    q: "Runway Visual Range (RVR) is a measure determined by:",
    options: [
      "Cloud base and wind speed only",
      "Atmospheric transparency, intensity of runway lights, and background illumination",
      "Dew point and QNH",
      "Runway friction coefficient"
    ],
    ans: 1,
    ref: "ICAO Annex 3 / Annex 14",
    exp: "RVR is calculated using atmospheric transmittance (transmissometer), runway light intensity setting, and background luminance (day/night).",
    trap: "All 3 factors: atmospheric transparency + runway light intensity + background illumination."
  },
  {
    id: "c4_26",
    topic: "Aerodromes & Lights",
    q: "What is the purpose of a 'Runway/Runway Hold Position Sign'?",
    options: [
      "Denotes entrance to a runway from a taxiway",
      "Denotes intersecting runways",
      "Denotes intersecting taxiways",
      "Denotes an ILS critical area"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "A runway/runway hold position sign (white on red, showing the intersecting runway designator) marks the holding position before an intersecting runway.",
    trap: "Runway/Runway = intersecting runways."
  },
  {
    id: "c4_27",
    topic: "Aerodromes & Lights",
    q: "'Instrument Runways' include which of the following?",
    options: [
      "Precision approach runways Category I, II, and III only",
      "Non-precision approach runways, and precision approach runways Category I, II, and III",
      "Non-instrument and precision runways",
      "Only runways with ILS"
    ],
    ans: 1,
    ref: "ICAO Annex 14, Chapter 1",
    exp: "Instrument runways consist of Non-Precision Approach runways + Precision Approach runways (CAT I, II, and III).",
    trap: "Don't forget Non-Precision Approach runways are also 'Instrument Runways'!"
  },
  {
    id: "c4_28",
    topic: "Aerodromes & Lights",
    q: "Low Visibility Procedures (LVP) are applied at an aerodrome to ensure safe operations during:",
    options: [
      "Severe thundershowers only",
      "Category II and III approaches and Low Visibility Take-Offs (LVTO)",
      "All night operations",
      "Special VFR flights"
    ],
    ans: 1,
    ref: "ICAO Annex 14 / Doc 9365",
    exp: "LVPs protect the ILS sensitive area and ground movement when RVR/ceiling drops below CAT I minima (for CAT II/III approaches and LVTO).",
    trap: "LVP = CAT II/III + Low Visibility Take-Offs (NOT standard CAT I)."
  },

  // --- PANS-OPS & INSTRUMENT APPROACHES ---
  {
    id: "c4_29",
    topic: "PANS-OPS & Approaches",
    q: "In a Precision Approach (ILS), glideslope intersection generally occurs at heights above runway elevation from:",
    options: [
      "150 m (492 ft) to 300 m (984 ft)",
      "300 m (984 ft) to 600 m (1,968 ft)",
      "300 m (984 ft) to 900 m (2,955 ft)",
      "150 m (492 ft) to 900 m (2,955 ft)"
    ],
    ans: 2,
    ref: "PANS-OPS Doc 8168",
    exp: "ILS glideslope interception (FAP) normally occurs between 300 m (1,000 ft) and 900 m (3,000 ft) above runway elevation.",
    trap: "1,000 ft to 3,000 ft = 300 m to 900 m."
  },
  {
    id: "c4_30",
    topic: "PANS-OPS & Approaches",
    q: "In a Non-Precision Approach, a 'Straight-In' approach is one where the angle between the final approach track and the extended runway centreline does not exceed:",
    options: ["15°", "20°", "30°", "45°"],
    ans: 2,
    ref: "PANS-OPS Doc 8168",
    exp: "For Category A/B aircraft, the angle can be up to 30° (and 15° for Cat C/D/E in newer PANS-OPS, though the standard DGCA general answer is 30°).",
    trap: "Straight Departure = 15°. Straight-in NPA = 30°."
  },
  {
    id: "c4_31",
    topic: "PANS-OPS & Approaches",
    q: "The Minimum Sector Altitude (MSA) established around a navigation facility provides at least 300 m (1,000 ft) obstacle clearance within a radius of:",
    options: ["10 NM", "15 NM", "25 NM", "30 NM"],
    ans: 2,
    ref: "PANS-OPS Doc 8168",
    exp: "MSA is valid within a 25 NM radius of the designated navigation aid/fix (with a 5 NM buffer beyond) and provides at least 300 m (984 ft / 1,000 ft) clearance.",
    trap: "MSA = 25 NM radius, 1,000 ft (300 m) clearance."
  },
  {
    id: "c4_32",
    topic: "PANS-OPS & Approaches",
    q: "When a visual manoeuvring (circling) area is established around an aerodrome, the Obstacle Clearance Altitude/Height (OCA/H) is determined:",
    options: [
      "For Category A and B aircraft only",
      "For Category C, D, and E aircraft only",
      "For EACH category of aircraft, and it may be different for each category",
      "As a single fixed value for all aircraft"
    ],
    ans: 2,
    ref: "PANS-OPS Doc 8168",
    exp: "Because faster aircraft have larger turning radii, circling OCA/H is calculated separately for each aircraft category (A, B, C, D, E).",
    trap: "Faster category = bigger circling radius = potentially higher obstacles = higher OCA/H."
  },
  {
    id: "c4_33",
    topic: "PANS-OPS & Approaches",
    q: "In a holding pattern, what is the zone of flexibility on either side of the three entry sector boundaries?",
    options: ["5°", "10°", "15°", "20°"],
    ans: 0,
    ref: "PANS-OPS Doc 8168",
    exp: "There is a ±5° zone of flexibility on either side of the entry sector boundaries (allowing the pilot to choose either adjacent entry).",
    trap: "Flexibility zone = 5°."
  },
  {
    id: "c4_34",
    topic: "PANS-OPS & Approaches",
    q: "If, after commencing an instrument approach, the reported RVR or visibility falls below the applicable minimum, the approach shall NOT be continued:",
    options: [
      "Below MDA/DA, as applicable",
      "Below 1,000 ft above the aerodrome (approach ban)",
      "Past the Initial Approach Fix",
      "Below the Transition Level"
    ],
    ans: 1,
    ref: "ICAO Annex 6 / DGCA CAR (Approach Ban)",
    exp: "Under the Approach Ban rule, if reported RVR/visibility drops below minimum, you may continue to 1,000 ft above aerodrome (or FAF), but shall NOT continue below 1,000 ft unless already past it—in which case you may continue to DA/MDA.",
    trap: "Approach ban gate = 1,000 ft above aerodrome."
  },
  {
    id: "c4_35",
    topic: "PANS-OPS & Approaches",
    q: "Decision Altitude (DA) is applicable to:",
    options: [
      "Non-Precision Approaches",
      "Precision Approaches (and APV with vertical guidance)",
      "Visual Circling Approaches",
      "PAPI Approaches only"
    ],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "Precision Approaches (ILS, GLS, PAR) use DA/DH. Non-Precision Approaches (VOR, NDB, LOC) and Circling use MDA/MDH.",
    trap: "Precision = DA/DH. Non-Precision = MDA/MDH."
  },
  {
    id: "c4_36",
    topic: "PANS-OPS & Approaches",
    q: "The Vat (threshold speed) range for a Category 'B' aircraft is:",
    options: [
      "Less than 91 kt",
      "91 to 120 kt inclusive",
      "121 to 140 kt inclusive",
      "141 to 165 kt inclusive"
    ],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "A = <91 kt | B = 91–120 kt | C = 121–140 kt | D = 141–165 kt | E = 166–210 kt.",
    trap: "Cat B = 91 to 120 kt (watch out for the '90 to 121' trap option!)."
  },
  {
    id: "c4_37",
    topic: "PANS-OPS & Approaches",
    q: "During flight through the Transition Layer, the vertical position of the aircraft shall be expressed as:",
    options: [
      "Altitude during climb, Flight Level during descent",
      "Flight Level during climb, Altitude (AMSL) during descent",
      "Always Altitude",
      "Always Flight Level"
    ],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "When climbing past TA you set 1013.25 → report Flight Levels. When descending past TL you set QNH → report Altitudes.",
    trap: "Climbing = Flight Level. Descending = Altitude."
  },
  {
    id: "c4_38",
    topic: "PANS-OPS & Approaches",
    q: "What are the 3 categories of Instrument Approach Procedures (IAPs)?",
    options: [
      "CAT I, CAT II, and CAT III",
      "Precision Approach (PA), Approach with Vertical Guidance (APV), and Non-Precision Approach (NPA)",
      "ILS, VOR, and NDB",
      "Visual, Circling, and Straight-in"
    ],
    ans: 1,
    ref: "ICAO Annex 6 / PANS-OPS",
    exp: "The 3 types of IAPs are: Precision Approach (PA), Approach with Vertical Guidance (APV), and Non-Precision Approach (NPA).",
    trap: "PA, APV, and NPA."
  },
  {
    id: "c4_39",
    topic: "PANS-OPS & Approaches",
    q: "What is the standard accuracy tolerance of a VOR ground/airborne system?",
    options: ["±2°", "±5°", "±10°", "±15°"],
    ans: 1,
    ref: "ICAO Annex 10 / PANS-OPS",
    exp: "Overall VOR system accuracy is ±5° (specifically ±5.2° with track guidance in PANS-OPS).",
    trap: "VOR = ±5°."
  },
  {
    id: "c4_40",
    topic: "PANS-OPS & Approaches",
    q: "Jeppesen En-route Navigation Charts are generally based on which map projection?",
    options: [
      "Mercator Projection",
      "Lambert Conformal Conic Projection",
      "Polar Stereographic Projection",
      "Gnomonic Projection"
    ],
    ans: 1,
    ref: "Air Navigation / Charts",
    exp: "Jeppesen en-route charts use the Lambert Conformal Conic projection (great circles are nearly straight lines, and scale is nearly constant).",
    trap: "Jeppesen = Lambert Conformal Conic."
  }
);
