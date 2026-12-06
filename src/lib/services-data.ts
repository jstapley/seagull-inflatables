export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  includes: string[];
  brands?: string[];
  certifications?: string[];
  faqs?: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "life-rafts",
    title: "Life Rafts & Life Saving Appliances",
    shortTitle: "Life Rafts & LSA",
    tagline: "SOLAS-certified inspection, repacking and sales",
    shortDescription:
      "We sell, test, service and certify a comprehensive range of life rafts and life-saving appliances for recreational, commercial and SOLAS vessels.",
    fullDescription:
      "When lives depend on your safety equipment, there's no room for uncertainty. Seagull Inflatables has been inspecting, repacking and certifying life rafts and life-saving appliances (LSA) for over 37 years. Our certified technicians work on recreational yachts, superyacht tenders, charter vessels and SOLAS commercial ships throughout the Caribbean. We handle everything from annual service intervals to full repacking, ensuring your equipment is always compliant and ready when it matters most.",
    image: "/images/liferafts.jpg",
    includes: [
      "Life raft inspection, repacking and certification",
      "Lifejacket servicing and re-arming",
      "Immersion suit inspection",
      "EPIRB and PLB testing and registration",
      "SART (Search and Rescue Transponder) inspection",
      "Rescue boat inspections",
      "Flare kit supply, inspection and disposal",
      "Hydrostatic release unit (HRU) replacement",
      "Throw ring and line inspections",
    ],
    certifications: ["SOLAS", "ISO 9650", "MED (Marine Equipment Directive)"],
    faqs: [
      {
        q: "How often does a life raft need to be serviced?",
        a: "Most manufacturers and maritime authorities require annual inspection. Some SOLAS-certified rafts allow for extended service intervals (up to 3 years for certain models), but this depends on the vessel type and flag state.",
      },
      {
        q: "Can you service life rafts from other islands?",
        a: "Yes. We regularly receive equipment from vessels across the Eastern Caribbean. We can assist with shipping logistics and return your equipment once serviced.",
      },
    ],
  },
  {
    slug: "inflatables",
    title: "Inflatables, Dinghies & Tenders",
    shortTitle: "Dinghies & Tenders",
    tagline: "Sales, repair, refit and re-tubing for all inflatable vessels",
    shortDescription:
      "From puncture repair to full refit projects for superyacht tenders — we service all makes of inflatable dinghies and rigid inflatables (RIBs).",
    fullDescription:
      "Seagull Inflatables is the Eastern Caribbean's go-to specialist for inflatable boats of all sizes. We handle everything from simple puncture repairs to complex refit projects on superyacht tenders and commercial rescue craft. Our workshop is equipped for structural repairs in inflatable fabric, Hypalon, PVC, fibreglass, steel and aluminium — whatever your tender is made of, we can fix it. We also offer re-tubing services when aging tubes need replacing on an existing RIB hull.",
    image: "/images/dinghies.jpg",
    includes: [
      "Puncture repair and patch work",
      "Valve replacement and testing",
      "Full re-gluing and tube replacement (re-tubing)",
      "Structural repairs: fibreglass, steel, aluminium",
      "Hypalon and PVC fabric repairs",
      "Full tender refit and refurbishment projects",
      "Sales of new inflatable dinghies and RIBs",
      "Dinghy haul-out and launch services",
      "Indoor, covered and outdoor storage",
    ],
    faqs: [
      {
        q: "My dinghy is leaking but I can't find the puncture — can you help?",
        a: "Yes. We have a pressure testing process that locates even the smallest leaks. Bring it in and we'll diagnose the issue and give you a repair estimate.",
      },
      {
        q: "Can you re-tube my RIB?",
        a: "Absolutely. If your hull is in good condition but the tubes are soft or degraded, re-tubing is a cost-effective alternative to buying a new tender. We work with Hypalon and PVC.",
      },
    ],
  },
  {
    slug: "fire-safety",
    title: "Portable & Fixed Fire Extinguishers",
    shortTitle: "Fire Extinguishers",
    tagline: "Sales, servicing and hydrostatic testing of marine fire equipment",
    shortDescription:
      "Complete fire extinguisher servicing for yachts and commercial vessels — portable units, fixed systems, and hydrostatic cylinder testing.",
    fullDescription:
      "Fire is one of the most serious hazards at sea. Seagull Inflatables provides comprehensive fire extinguisher sales and servicing for all vessel types — from small cruising yachts to large commercial vessels. We service dry powder, CO2, clean agent and foam units, and can perform hydrostatic pressure testing of cylinders on-site. Our team ensures your extinguishers are always charged, within date and compliant with flag state requirements.",
    image: "/images/fire-extinguishers.webp",
    includes: [
      "Portable fire extinguisher inspection and recharge",
      "Fixed fire suppression system inspection",
      "Dry powder, CO2, foam and clean agent extinguishers",
      "Hydrostatic pressure testing of cylinders",
      "Extinguisher sales and supply",
      "SOLAS compliance checks",
      "Bracket and mounting hardware supply",
    ],
    certifications: ["SOLAS", "ISO 11601"],
    faqs: [
      {
        q: "How often should fire extinguishers be serviced?",
        a: "Annual inspection is required for most marine fire extinguishers. Cylinders typically require hydrostatic testing every 5 years. We'll advise on the schedule specific to your equipment.",
      },
    ],
  },
  {
    slug: "outboards",
    title: "Outboard Engine Sales & Service",
    shortTitle: "Outboards",
    tagline: "Authorized service for Yamaha, Mercury, Tohatsu, Suzuki & Honda",
    shortDescription:
      "Sales, servicing, repairs and parts for all major outboard brands. From routine maintenance to major overhauls, our technicians keep your engines running.",
    fullDescription:
      "Whether you need a routine service, a full overhaul, or just a part for a quick fix, Seagull Inflatables has the expertise and stock to get your outboard back on the water fast. We service and repair Yamaha, Mercury, Tohatsu, Suzuki and Honda engines of all sizes, from small tender motors to powerful twin-engine RIB setups. We carry a comprehensive stock of spare parts for all the brands we service, minimising waiting time for most repairs.",
    image: "/images/outboards.jpg",
    includes: [
      "Routine service and maintenance",
      "Carburettor cleaning and overhaul",
      "Impeller and water pump replacement",
      "Gear case inspection and service",
      "Fuel system diagnostics and repair",
      "Electrical fault diagnosis",
      "Engine installation on new tenders",
      "Spare parts supply for all major brands",
    ],
    brands: ["Yamaha", "Mercury", "Tohatsu", "Suzuki", "Honda"],
    faqs: [
      {
        q: "Do you stock spare parts?",
        a: "Yes. We carry a wide range of spare parts for all the brands we service. For less common parts we can order and usually receive them within a few days.",
      },
      {
        q: "My outboard won't start — can I bring it in without an appointment?",
        a: "Yes, drop it off and we'll diagnose it. We'll contact you with our findings and a repair estimate before proceeding with any work.",
      },
    ],
  },
  {
    slug: "gmdss",
    title: "GMDSS Radio Installation & Inspection",
    shortTitle: "GMDSS Radio",
    tagline: "Certified GMDSS inspections and equipment for SOLAS compliance",
    shortDescription:
      "Inspection, certification and installation of Global Maritime Distress and Safety System (GMDSS) equipment for commercial and charter vessels.",
    fullDescription:
      "The Global Maritime Distress and Safety System (GMDSS) is mandatory for SOLAS vessels and strongly recommended for all offshore passages. Seagull Inflatables provides certified GMDSS equipment inspection, testing and certification services, ensuring your vessel's communications and distress equipment meet flag state requirements. We also supply and install GMDSS equipment including EPIRBs, SARTs, VHF radios and MF/HF systems.",
    image: "/images/gmdss.jpg",
    includes: [
      "GMDSS equipment inspection and testing",
      "GMDSS certificate issuance",
      "EPIRB registration and inspection",
      "SART testing and certification",
      "VHF radio inspection (fixed and handheld)",
      "MF/HF radio inspection",
      "NAVTEX receiver inspection",
      "Battery and power supply testing",
      "GMDSS equipment supply and installation",
    ],
    certifications: ["SOLAS Chapter IV", "ITU Radio Regulations"],
    faqs: [
      {
        q: "Which vessels require GMDSS?",
        a: "GMDSS is mandatory for SOLAS vessels (commercial vessels over 300 GT on international voyages and passenger ships). Charter yachts and larger cruising boats may also be required to carry GMDSS equipment depending on their flag state and trading area.",
      },
      {
        q: "How long does a GMDSS inspection take?",
        a: "A typical GMDSS inspection takes 2–4 hours depending on the size of the vessel and the number of equipment items to be tested.",
      },
    ],
  },
  {
    slug: "fabric-covers",
    title: "Fabric Covers & Upholstery",
    shortTitle: "Fabric Covers",
    tagline: "Custom-made covers for boats, pontoons, fenders and tenders",
    shortDescription:
      "We design and manufacture bespoke boat covers, pontoon covers, chaps, fender covers and boarding ladder covers — all made to measure.",
    fullDescription:
      "A well-made cover protects your investment and keeps your vessel looking its best. Seagull Inflatables designs and manufactures custom fabric covers for all types of boats and marine equipment. From full boat covers and pontoon covers to chaps, fender covers, dinghy covers and boarding ladder covers, everything is made to measure in our workshop using high-quality, UV-resistant marine fabrics. We also offer upholstery services for dinghy seats and tender interiors.",
    image: "/images/fabric-covers.jpg",
    includes: [
      "Full boat covers (all sizes)",
      "Pontoon covers",
      "Inflatable dinghy chaps (tube protection)",
      "Fender covers",
      "Boarding ladder covers",
      "Dinghy seat upholstery",
      "Tender interior upholstery",
      "Custom storage bags and equipment covers",
    ],
    faqs: [
      {
        q: "Can you make a cover for an unusual or custom-shaped boat?",
        a: "Yes. We take measurements on-site and fabricate everything to fit. If you can't bring the boat to us, we can often work from accurate measurements and drawings.",
      },
    ],
  },
  {
    slug: "ansul",
    title: "ANSUL R102 Fire Suppression Systems",
    shortTitle: "ANSUL R102",
    tagline: "Certified installation and inspection of galley fire suppression systems",
    shortDescription:
      "We are certified ANSUL R102 engineers offering installation, inspection and maintenance of commercial kitchen and galley fire suppression systems.",
    fullDescription:
      "The ANSUL R102 is the industry-standard commercial kitchen fire suppression system, required aboard many charter yachts, cruise ships and commercial vessels with professional galleys. Seagull Inflatables holds ANSUL R102 certification and provides installation, six-monthly inspection and maintenance services throughout Antigua and the Eastern Caribbean. Our engineers ensure your system is correctly installed, fully charged and compliant with applicable regulations.",
    image: "/images/ansul.jpg",
    includes: [
      "ANSUL R102 system installation",
      "Six-monthly inspection and certification",
      "System recharge and cartridge replacement",
      "Nozzle inspection and replacement",
      "Fuel shut-off valve testing",
      "Fusible link replacement",
      "Full system commissioning",
      "Compliance documentation for flag state inspections",
    ],
    certifications: ["ANSUL R102 Certified", "SOLAS"],
    faqs: [
      {
        q: "How often does an ANSUL R102 system need inspecting?",
        a: "ANSUL R102 systems require inspection every six months. We'll keep you on a service schedule and contact you when your system is due.",
      },
      {
        q: "Is the ANSUL R102 required on charter yachts?",
        a: "It is required on vessels with commercial galley equipment (deep fryers, grills etc.) operating under commercial codes. Many flag states and classification societies require it. We can advise based on your vessel type and trading area.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
