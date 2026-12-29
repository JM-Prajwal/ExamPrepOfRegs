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
