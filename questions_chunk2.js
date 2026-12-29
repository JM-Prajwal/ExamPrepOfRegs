window.DGCA_QUESTIONS.push(
  // --- AIS, NOTAMS & MET ---
  {
    id: "c2_01",
    topic: "AIS & Flight Plans",
    q: "A NOTAM valid for more than 2 hours (and long-duration international/domestic operational info) is issued under:",
    options: ["Series A", "Series B", "Series C", "Series S"],
    ans: 0,
    ref: "Indian AIP / AIS",
    exp: "In India, Series A NOTAMs contain information of concern to long- or medium-range flights and remain valid for more than 2 hours.",
    trap: "Series A = >2 hours. Series C = domestic flights only."
  },
  {
    id: "c2_02",
    topic: "AIS & Flight Plans",
    q: "What does NOTAM (R) signify?",
    options: ["NOTAM Restricted", "NOTAM Replace", "NOTAM Revised", "NOTAM Routine"],
    ans: 1,
    ref: "ICAO Annex 15",
    exp: "NOTAM types: (N) = New, (R) = Replacing a previous NOTAM, (C) = Cancelling a previous NOTAM.",
    trap: "Simple triad: N = New, R = Replace, C = Cancel."
  },
  {
    id: "c2_03",
    topic: "AIS & Flight Plans",
    q: "In which section of the AIP is information regarding Prohibited, Restricted, and Danger areas published?",
    options: ["GEN", "ENR", "AD", "FAL"],
    ans: 1,
    ref: "ICAO Annex 15",
    exp: "AIP has 3 parts: GEN (General, charges, SAR, differences), ENR (En-route, airspace, Prohibited/Restricted/Danger areas), and AD (Aerodromes).",
    trap: "Charges & fees → GEN. Prohibited/Restricted/Danger areas → ENR. Runway data → AD."
  },
  {
    id: "c2_04",
    topic: "AIS & Flight Plans",
    q: "A checklist of AIP Supplements currently in force shall be issued at intervals of:",
    options: ["Not more than 28 days", "Not more than 1 month", "Not more than 2 months", "Not more than 3 months"],
    ans: 1,
    ref: "ICAO Annex 15",
    exp: "Checklists of valid AIP Supplements are issued at intervals of not more than one month (via the monthly plain-language NOTAM/Supplement checklist).",
    trap: "AIRAC cycle = 28 days. AIP Supplement checklist = Not more than 1 month."
  },
  {
    id: "c2_05",
    topic: "AIS & Flight Plans",
    q: "A notice providing information on Rules of the Air, Air Traffic Services, and Air Navigation Procedures distributed in advance of its effective date is:",
    options: ["An AIRAC", "A NOTAM RAC", "An Advisory NOTAM", "An AIC"],
    ans: 0,
    ref: "ICAO Annex 15",
    exp: "AIRAC (Aeronautical Information Regulation and Control) distributes operationally significant changes in advance on a fixed 28-day effective-date cycle.",
    trap: "Distributed 42 days in advance, effective every 28 days."
  },
  {
    id: "c2_06",
    topic: "AIS & Flight Plans",
    q: "When 'CAVOK' is reported in a METAR, what are the visibility and cloud criteria?",
    options: [
      "Visibility 8 km or more, no cloud below 3,000 ft AGL",
      "Visibility 10 km or more, no cloud below 5,000 ft (1,500 m) AGL or highest MSA, no CB/TCU, no significant weather",
      "Visibility 10 km or more, no cloud below 1,500 ft AGL",
      "Visibility 5 km or more, sky completely clear"
    ],
    ans: 1,
    ref: "ICAO Annex 3",
    exp: "CAVOK requires: Visibility ≥10 km, no cloud below 5,000 ft (1,500 m) or highest MSA (whichever is greater), no CB/TCU, and no significant weather.",
    trap: "Watch the units! 1,500 METRES = 5,000 FEET—don't get tricked by '1,500 feet'!"
  },

  // --- FLIGHT PLANS & ALTIMETRY ---
  {
    id: "c2_07",
    topic: "AIS & Flight Plans",
    q: "How far in advance of Estimated Off-Block Time (EOBT) should a Flight Plan be filed prior to departure?",
    options: ["10 minutes", "30 minutes", "60 minutes (1 hour)", "3 hours"],
    ans: 2,
    ref: "ICAO Annex 2 / PANS-ATM",
    exp: "A flight plan must be submitted at least 60 minutes before departure (EOBT). If filed in flight (AFIL), at least 10 minutes before entering the controlled airspace/reporting point.",
    trap: "On ground = 60 mins before EOBT. Airborne = 10 mins."
  },
  {
    id: "c2_08",
    topic: "AIS & Flight Plans",
    q: "Which letter in Flight Plan Item 8 indicates a flight starting under VFR and subsequently changing to IFR?",
    options: ["I", "V", "Y", "Z"],
    ans: 3,
    ref: "PANS-ATM Doc 4444",
    exp: "I = IFR | V = VFR | Y = IFR first, then VFR | Z = VFR first, then IFR.",
    trap: "Alphabet trick: Y comes before Z, and IFR is 'higher' than VFR—so Y = IFR→VFR, Z = VFR→IFR."
  },
  {
    id: "c2_09",
    topic: "AIS & Flight Plans",
    q: "In Flight Plan Item 13 (submitted before departure), the departure time entered is the:",
    options: ["Allocated slot time", "Estimated take-off time", "Estimated off-block time (EOBT)", "Estimated time over first en-route fix"],
    ans: 2,
    ref: "PANS-ATM Doc 4444",
    exp: "Item 13 always uses EOBT (Estimated Off-Block Time) in 4-digit UTC.",
    trap: "Off-block time, NOT take-off time."
  },
  {
    id: "c2_10",
    topic: "AIS & Flight Plans",
    q: "In Flight Plan Item 15 (Route), how is the coordinate 41°35' North, 4°15' East entered?",
    options: ["4135N00415E", "41°35'N 04°15'E", "N4135E00415", "4135N0415E"],
    ans: 0,
    ref: "PANS-ATM Doc 4444, Appendix 2",
    exp: "Latitude is 4 digits (DDMM) + N/S; Longitude is 5 digits (DDDMM) + E/W, with leading zeros and no spaces: 4135N00415E.",
    trap: "Longitude ALWAYS needs 3 digits for degrees (004, not 04)."
  },
  {
    id: "c2_11",
    topic: "AIS & Flight Plans",
    q: "When climbing through the Transition Altitude, a departing IFR pilot changes the altimeter setting from:",
    options: [
      "1013.25 hPa to QNH",
      "QNH to 1013.25 hPa (QNE)",
      "QFE to QNH",
      "QNH to QFE"
    ],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "Climbing past Transition Altitude → set Standard (1013.25 hPa). Descending past Transition Level → set local QNH.",
    trap: "Memory hook: 'Climbing to Altitude = set Standard; Descending to Level = set Local (QNH)'."
  },
  {
    id: "c2_12",
    topic: "AIS & Flight Plans",
    q: "What defines the Transition Level?",
    options: [
      "The highest altitude available below the transition altitude",
      "The lowest Flight Level available for use above the Transition Altitude",
      "A fixed level published on all approach charts",
      "The midpoint of the transition layer"
    ],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "Transition Level (TL) is the lowest Flight Level available for use above the Transition Altitude (TA), calculated by ATC based on current QNH.",
    trap: "TA is fixed (published); TL floats with QNH."
  },
  {
    id: "c2_13",
    topic: "AIS & Flight Plans",
    q: "Repetitive Flight Plans (RPLs) shall NOT be used unless flights are operated regularly on the same day(s) of consecutive weeks and:",
    options: [
      "On at least 20 occasions",
      "On at least 10 occasions, or every day over a period of at least 10 consecutive days",
      "On at least 5 occasions",
      "Only for VFR domestic flights"
    ],
    ans: 1,
    ref: "PANS-ATM Doc 4444",
    exp: "RPLs are for regular IFR flights operated on at least 10 occasions or daily for at least 10 consecutive days.",
    trap: "Remember the number 10 (10 occasions or 10 consecutive days)."
  },

  // --- ATC, RADAR & SEPARATION ---
  {
    id: "c2_14",
    topic: "ATC & Separation",
    q: "An aircraft is considered to be maintaining its assigned level (non-RVSM) as long as SSR Mode C derived level info is within:",
    options: ["±100 ft", "±200 ft", "±300 ft", "±500 ft"],
    ans: 2,
    ref: "PANS-ATM Doc 4444",
    exp: "In non-RVSM airspace, Mode C tolerance is ±300 ft. In RVSM airspace (FL290–FL410), it tightens to ±200 ft.",
    trap: "Standard non-RVSM = ±300 ft. RVSM = ±200 ft."
  },
  {
    id: "c2_15",
    topic: "ATC & Separation",
    q: "Radar identification of a departing aircraft can be achieved if a radar blip is observed within what distance from the Departure End of the Runway (DER)?",
    options: ["1 NM", "3 NM", "5 NM", "10 NM"],
    ans: 0,
    ref: "PANS-ATM Doc 4444",
    exp: "A departing aircraft can be radar-identified if its position indication is observed within 1 NM of the end of the runway.",
    trap: "Just 1 NM from DER!"
  },
  {
    id: "c2_16",
    topic: "ATC & Separation",
    q: "What is the minimum longitudinal separation based on DME (same track, same level) when the leading aircraft is at least 20 kt TAS faster than the succeeding aircraft?",
    options: ["5 NM", "10 NM", "15 NM", "20 NM"],
    ans: 1,
    ref: "PANS-ATM Doc 4444",
    exp: "Standard DME separation on the same track is 20 NM. It reduces to 10 NM if the leading aircraft maintains a TAS of 20 kt or more faster.",
    trap: "Standard = 20 NM. Leading 20 kt faster = 10 NM."
  },
  {
    id: "c2_17",
    topic: "ATC & Separation",
    q: "What is the minimum longitudinal time separation at the same cruising level when nav aids permit frequent position/speed checks and the preceding aircraft is 20 kt TAS faster?",
    options: ["3 minutes", "5 minutes", "10 minutes", "15 minutes"],
    ans: 1,
    ref: "PANS-ATM Doc 4444",
    exp: "Same track/level time separation: Standard = 15 min | Good nav aids = 10 min | Preceding 20 kt faster = 5 min | Preceding 40 kt faster = 3 min.",
    trap: "Ladder: 15 min → 10 min → 5 min (20 kt) → 3 min (40 kt)."
  },
  {
    id: "c2_18",
    topic: "ATC & Separation",
    q: "When Mach Number Technique is applied, the minimum longitudinal separation between turbojet aircraft on the same track is:",
    options: ["5 minutes", "10 minutes", "15 minutes", "20 minutes"],
    ans: 1,
    ref: "PANS-ATM Doc 4444",
    exp: "With Mach Number Technique (same track, whether level, climbing, or descending), minimum longitudinal separation is 10 minutes (provided preceding aircraft maintains equal or greater Mach).",
    trap: "Mach Number Technique standard minimum = 10 minutes."
  },
  {
    id: "c2_19",
    topic: "ATC & Separation",
    q: "If an arriving aircraft is making a straight-in instrument approach, a departing aircraft may take off in any direction until how many minutes before the arriving aircraft is estimated over the runway?",
    options: ["2 minutes", "3 minutes", "5 minutes", "10 minutes"],
    ans: 2,
    ref: "PANS-ATM Doc 4444",
    exp: "A departing aircraft may take off in ANY direction until 5 minutes before a straight-in arriving aircraft is estimated over the instrument runway.",
    trap: "Any direction = 5 minutes. (Diverging ≥45° from reciprocal of approach track = 3 minutes)."
  },
  {
    id: "c2_20",
    topic: "ATC & Separation",
    q: "What is the shortest wake turbulence radar separation distance for a 'Light' aircraft landing behind a 'Heavy' aircraft?",
    options: ["3 NM", "4 NM", "5 NM", "6 NM"],
    ans: 3,
    ref: "PANS-ATM Doc 4444",
    exp: "Wake turbulence radar separation: Heavy behind Heavy = 4 NM | Medium behind Heavy = 5 NM | Light behind Heavy = 6 NM | Light behind Medium = 5 NM.",
    trap: "Heavy→Medium = 5 NM; Heavy→Light = 6 NM."
  },
  {
    id: "c2_21",
    topic: "ATC & Separation",
    q: "A Control Zone (CTR) shall extend laterally to at least what distance from the centre of the aerodrome(s) in the direction from which approaches may be made?",
    options: ["5 NM", "10 NM", "15 NM", "20 NM"],
    ans: 0,
    ref: "ICAO Annex 11",
    exp: "A CTR starts at the surface and extends laterally at least 5 NM from the centre of the aerodrome(s) in the direction of approaches.",
    trap: "CTR lateral minimum = 5 NM. CTA lower limit = at least 200 m (700 ft) AGL."
  },
  {
    id: "c2_22",
    topic: "ATC & Separation",
    q: "The lower limit of a Control Area (CTA) shall be established at a height above ground or water of not less than:",
    options: ["150 metres (500 ft)", "200 metres (700 ft)", "300 metres (1,000 ft)", "500 metres (1,650 ft)"],
    ans: 1,
    ref: "ICAO Annex 11",
    exp: "A CTA does not start at the ground (that's a CTR); its lower limit must be at least 200 m (700 ft) above ground or water.",
    trap: "200 m / 700 ft AGL is the classic Annex 11 number."
  },
  {
    id: "c2_23",
    topic: "ATC & Separation",
    q: "When at the holding point, ATC transmits 'Cleared for immediate take-off'. What does this mean?",
    options: [
      "Complete all power checks first, then take off",
      "Take off within 30 seconds",
      "Taxi immediately onto the runway and commence a rolling take-off without stopping",
      "Line up and wait for further clearance"
    ],
    ans: 2,
    ref: "PANS-ATM Doc 4444",
    exp: "'Cleared for immediate take-off' means enter the runway and take off immediately without stopping on the runway. If unable, refuse the clearance.",
    trap: "Never stop on the runway on an 'immediate' clearance."
  },
  {
    id: "c2_24",
    topic: "ATC & Separation",
    q: "In India, 'W' ATS route designators are earmarked for:",
    options: ["International routes", "Domestic non-RNAV routes", "High-altitude supersonic routes", "Helicopter routes"],
    ans: 1,
    ref: "ICAO Annex 11 / Indian AIP",
    exp: "In India, 'W' routes (like W10, W20) are domestic non-RNAV airways. ('A, B, G, R' = Regional/International non-RNAV; 'L, M, N, P' = Regional RNAV).",
    trap: "W = Domestic non-RNAV in India."
  },

  // --- AERODROMES, MARKINGS & LIGHTING ---
  {
    id: "c2_25",
    topic: "Aerodromes & Lights",
    q: "A STOPWAY is a defined rectangular area on the ground at the end of TORA prepared as a suitable area where:",
    options: [
      "A landing aircraft can stop if it overruns the runway",
      "An aircraft can be stopped in the case of an abandoned take-off",
      "An aircraft makes its initial climb",
      "Ground vehicles park"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Stopway = specifically for stopping during an abandoned/rejected take-off (RTO). Clearway = for initial climb to a specified height.",
    trap: "Stopway is NEVER counted in Landing Distance Available (LDA)—only in ASDA (TORA + Stopway)."
  },
  {
    id: "c2_26",
    topic: "Aerodromes & Lights",
    q: "A CLEARWAY is a defined rectangular area established to:",
    options: [
      "Permit an aircraft to stop if it aborts take-off",
      "Permit an aircraft to make a portion of its initial climb to a specified height",
      "Reduce damage from runway excursions",
      "Provide taxiway clearance"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Clearway is an obstacle-free area (can be over land or water) under aerodrome control over which an aircraft makes part of its initial climb. TODA = TORA + Clearway.",
    trap: "Stopway = RTO stop. Clearway = Initial climb."
  },
  {
    id: "c2_27",
    topic: "Aerodromes & Lights",
    q: "A measured runway friction coefficient of 0.25 and below corresponds to which estimated braking action?",
    options: ["Good (Code 5)", "Medium (Code 3)", "Medium to Poor (Code 2)", "Poor (Code 1)"],
    ans: 3,
    ref: "ICAO Annex 14",
    exp: "≥0.40 = Good (5) | 0.39–0.36 = Medium/Good (4) | 0.35–0.30 = Medium (3) | 0.29–0.26 = Medium/Poor (2) | ≤0.25 = Poor (1).",
    trap: "Remember the endpoints: ≥0.40 = Good (5), ≤0.25 = Poor (1)."
  },
  {
    id: "c2_28",
    topic: "Aerodromes & Lights",
    q: "Runway Threshold Lights shall be:",
    options: [
      "Flashing white lights",
      "Fixed unidirectional lights showing GREEN in the direction of approach to the runway",
      "Fixed omnidirectional red lights",
      "Fixed green or white lights"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Runway threshold lights are fixed unidirectional GREEN lights facing the approach. Runway end lights are fixed unidirectional RED lights.",
    trap: "Threshold = Fixed Green. Runway Threshold Identification Lights (RTIL) = Flashing White!"
  },
  {
    id: "c2_29",
    topic: "Aerodromes & Lights",
    q: "Runway Threshold Identification Lights (RTIL), when provided, shall be:",
    options: ["Fixed green", "Flashing green", "Fixed white", "Flashing white"],
    ans: 3,
    ref: "ICAO Annex 14",
    exp: "RTILs are a pair of synchronized FLASHING WHITE lights placed symmetrically outside the runway edges at the threshold.",
    trap: "Don't mix up Threshold Lights (fixed green) with Threshold Identification Lights (flashing white)."
  },
  {
    id: "c2_30",
    topic: "Aerodromes & Lights",
    q: "In the PAPI system, if a pilot is ON or close to the correct approach slope, they will see:",
    options: [
      "Two units nearest the runway as RED and two units farthest as WHITE",
      "Three units nearest the runway as RED and one as WHITE",
      "All four units as WHITE",
      "Two units nearest the runway as WHITE and two farthest as RED"
    ],
    ans: 0,
    ref: "ICAO Annex 14",
    exp: "PAPI (left side of runway): 2 Red inboard (nearest runway) + 2 White outboard = On slope. 3 Red / 1 White = Slightly low. 4 Red = Too low.",
    trap: "Hook: 'White over White = You're out of sight (high). Red over Red = You're dead (low). 2 White 2 Red = Just right!'"
  },
  {
    id: "c2_31",
    topic: "Aerodromes & Lights",
    q: "Which colour combination is correct for Aerodrome Information Signs?",
    options: [
      "Red background with white inscription",
      "Yellow background with black inscription (direction) OR black background with yellow inscription (location)",
      "Orange background with black inscription",
      "Black background with red inscription"
    ],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "Mandatory Instruction signs = White on Red. Information signs: Location = Yellow on Black ('Black square, you're there'); Direction/Destination = Black on Yellow.",
    trap: "Mandatory = White on Red. Location = Yellow on Black. Direction = Black on Yellow."
  },
  {
    id: "c2_32",
    topic: "Aerodromes & Lights",
    q: "A black letter 'C' displayed vertically against a yellow background at an aerodrome indicates:",
    options: [
      "Customs clearance office",
      "Air Traffic Services Reporting Office (ARO)",
      "Control Tower",
      "Cargo terminal"
    ],
    ans: 1,
    ref: "ICAO Annex 2, Appendix 1",
    exp: "A black 'C' on a yellow background marks the location of the ATS Reporting Office (where pilots file flight plans and get briefings).",
    trap: "C = Reporting Office (ARO), NOT Customs!"
  },
  {
    id: "c2_33",
    topic: "Aerodromes & Lights",
    q: "A transverse white stripe painted across a runway is associated with:",
    options: ["A closed runway", "A displaced threshold", "A stopway", "A rapid exit taxiway"],
    ans: 1,
    ref: "ICAO Annex 14",
    exp: "A displaced threshold is marked with a transverse white bar/stripe (with white arrows leading up to it if usable for take-off/taxi).",
    trap: "Closed runway = White Cross (X). Displaced threshold = Transverse white stripe."
  },
  {
    id: "c2_34",
    topic: "Aerodromes & Lights",
    q: "How many threshold stripes are required on a runway of 25 metres width?",
    options: ["4", "6", "8", "12"],
    ans: 1,
    ref: "ICAO Annex 14, Table 5-1",
    exp: "Threshold stripes by runway width: 18 m = 4 | 23 m = 6 | 30 m = 8 | 45 m = 12 | 60 m = 16. A 25 m runway falls in the 23 m bracket → 6 stripes.",
    trap: "Quick table: 18→4, 23→6, 30→8, 45→12, 60→16."
  },

  // --- PANS-OPS & INSTRUMENT PROCEDURES ---
  {
    id: "c2_35",
    topic: "PANS-OPS & Approaches",
    q: "During a straight departure, the initial departure track is within what angle of the runway centreline alignment?",
    options: ["10°", "15°", "25°", "30°"],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "A Straight Departure has an initial track within 15° of the runway centreline. (A Straight-in Non-Precision Approach is within 30°).",
    trap: "Straight Departure = 15°. Straight-in Approach = 30°."
  },
  {
    id: "c2_36",
    topic: "PANS-OPS & Approaches",
    q: "For an omni-directional departure, the aircraft must climb on the extended runway centreline to what minimum height before turning?",
    options: ["90 m (295 ft)", "120 m (394 ft)", "150 m (492 ft)", "300 m (984 ft)"],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "Minimum turn height on an omni-directional / turning departure is 120 m (394 ft) above aerodrome/DER elevation (providing 90 m obstacle clearance).",
    trap: "Turn height = 120 m (394 ft). Obstacle clearance before turn = 90 m."
  },
  {
    id: "c2_37",
    topic: "PANS-OPS & Approaches",
    q: "What is the Minimum Obstacle Clearance (MOC) in the primary area of the Initial Approach Segment?",
    options: ["150 m (492 ft)", "210 m (690 ft)", "300 m (984 ft)", "90 m (295 ft)"],
    ans: 2,
    ref: "PANS-OPS Doc 8168",
    exp: "Primary area MOC: Initial = 300 m (984 ft) | Intermediate = reduces from 300 m to 150 m | Final (NPA with FAF) = 75 m (90 m without FAF).",
    trap: "Initial = 300 m. Intermediate = 150 m."
  },
  {
    id: "c2_38",
    topic: "PANS-OPS & Approaches",
    q: "What is the standard Procedure Design Gradient (PDG) for departures, and the nominal climb gradient for missed approaches?",
    options: [
      "PDG 2.5% | Missed Approach 3.3%",
      "PDG 3.3% | Missed Approach 2.5%",
      "PDG 3.0% | Missed Approach 3.0%",
      "PDG 5.0% | Missed Approach 2.5%"
    ],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "Departure PDG = 3.3% (2.5% Obstacle Identification Surface + 0.8% margin). Nominal Missed Approach climb gradient = 2.5%.",
    trap: "Departure = 3.3%. Missed Approach = 2.5%. Don't flip them!"
  },
  {
    id: "c2_39",
    topic: "PANS-OPS & Approaches",
    q: "For a Category I Precision Approach, the Decision Height (DH) cannot be lower than:",
    options: ["100 ft", "150 ft", "200 ft", "250 ft"],
    ans: 2,
    ref: "ICAO Annex 6 / Annex 14",
    exp: "CAT I: DH ≥ 200 ft, RVR ≥ 550 m | CAT II: DH < 200 ft to ≥ 100 ft, RVR ≥ 300 m | CAT IIIA: DH < 100 ft, RVR ≥ 200 m.",
    trap: "CAT I = 200 ft / 550 m. CAT II = 100 ft / 300 m."
  },
  {
    id: "c2_40",
    topic: "PANS-OPS & Approaches",
    q: "Aircraft approach speed categories (A–E) are based on Vat, which is calculated as stalling speed in landing configuration (Vso) at max certificated landing mass multiplied by:",
    options: ["1.15", "1.3", "1.45", "1.5"],
    ans: 1,
    ref: "PANS-OPS Doc 8168",
    exp: "Vat = 1.3 × Vso. Categories: A (<91 kt), B (91–120 kt), C (121–140 kt), D (141–165 kt), E (166–210 kt).",
    trap: "Always 1.3 × Vso."
  }
);
