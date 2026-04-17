// ============================================================
//  HG STAR – PRODUCT DATA
//  Sources: HGSTAR_Price_list-HGTEC2026.xlsx + HG_Star_Product_.pdf
// ============================================================

const PRODUCTS = [

  // ──────────────────────────────────────────────────────────
  // PLATE CUTTING – Smart E Series (Budget)
  // ──────────────────────────────────────────────────────────
  {
    id: "3015E-1.5",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 3015E",
    subtitle: "1.5 kW · 3×1.5 m",
    badge: "Entry Level",
    icon: "⚡",
    image: "profucts/image.png",
    dealerPrice: 12200,
    endPrice: 15860,
    currency: "EUR",
    specs: {
      "Laser Power": "1.5 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS03K",
      "CNC System": "HGSTAR XC-3000",
      "Servo & Driver": "Delta",
      "Max Speed": "80 m/min · 0.8G",
      "Position Accuracy": "0.05 mm",
      "Reposition Acc.": "0.03 mm",
      "Exchange Table": "No",
      "Camera": "None",
      "Display": "22-inch screen",
      "Container": "1 × 20GP",
      "Warranty": "Machine: 2 yr · Laser source: 2 yr"
    }
  },
  {
    id: "3015E-2",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 3015E",
    subtitle: "2 kW · 3×1.5 m",
    badge: "Entry Level",
    icon: "⚡",
    image: "profucts/image.png",
    dealerPrice: 13200,
    endPrice: 17160,
    currency: "EUR",
    specs: {
      "Laser Power": "2 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS03K",
      "CNC System": "HGSTAR XC-3000",
      "Servo & Driver": "Delta",
      "Max Speed": "80 m/min · 0.8G",
      "Position Accuracy": "0.05 mm",
      "Exchange Table": "No",
      "Display": "22-inch screen",
      "Container": "1 × 20GP",
      "Warranty": "Machine: 2 yr · Laser source: 2 yr"
    }
  },
  {
    id: "3015E-3",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 3015E",
    subtitle: "3 kW · 3×1.5 m",
    icon: "⚡",
    image: "profucts/image.png",
    dealerPrice: 14000,
    endPrice: 18200,
    currency: "EUR",
    specs: {
      "Laser Power": "3 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "CNC System": "HGSTAR XC-3000",
      "Servo & Driver": "Delta",
      "Max Speed": "80 m/min · 0.8G",
      "Exchange Table": "No",
      "Display": "22-inch screen",
      "Container": "1 × 20GP"
    }
  },
  {
    id: "3015E-6",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 3015E",
    subtitle: "6 kW · 3×1.5 m",
    icon: "⚡",
    image: "profucts/image.png",
    dealerPrice: 19250,
    endPrice: 25025,
    currency: "EUR",
    specs: {
      "Laser Power": "6 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS06K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Delta",
      "Valves": "SMC low + high pressure",
      "Max Speed": "80 m/min · 0.8G",
      "Display": "22-inch screen",
      "Container": "1 × 20GP"
    }
  },

  // ──────────────────────────────────────────────────────────
  // PLATE CUTTING – Smart 3015 PRO
  // ──────────────────────────────────────────────────────────
  {
    id: "3015PRO-2",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 3015 PRO",
    subtitle: "2 kW · 3×1.5 m",
    badge: "Best Seller",
    icon: "🔴",
    image: "profucts/image1.png",
    dealerPrice: 24500,
    endPrice: 31850,
    currency: "EUR",
    specs: {
      "Laser Power": "2 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS03K",
      "CNC System": "HGSTAR XC-3000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes (pneumatic door)",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Max Speed": "120 m/min · 1.2G",
      "Container": "1 × 40HQ",
      "Warranty": "Machine: 2 yr · Laser: 2 yr"
    }
  },
  {
    id: "3015PRO-6",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 3015 PRO",
    subtitle: "6 kW · 3×1.5 m",
    icon: "🔴",
    image: "profucts/image1.png",
    dealerPrice: 30600,
    endPrice: 39780,
    currency: "EUR",
    specs: {
      "Laser Power": "6 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS06K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Valves": "SMC low + high pressure",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "3015PRO-12",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 3015 PRO",
    subtitle: "12 kW · 3×1.5 m",
    badge: "High Power",
    icon: "⚙️",
    image: "profucts/image1.png",
    dealerPrice: 45500,
    endPrice: 59150,
    currency: "EUR",
    specs: {
      "Laser Power": "12 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS12K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Warranty": "Machine: 2 yr · Laser: 3 yr (12–30 kW)",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "3015PRO-20",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 3015 PRO",
    subtitle: "20 kW · 3×1.5 m",
    badge: "Ultra Power",
    icon: "⚙️",
    image: "profucts/image1.png",
    dealerPrice: 64750,
    endPrice: 84175,
    currency: "EUR",
    specs: {
      "Laser Power": "20 kW",
      "Cutting Table": "3,048 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS20K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Warranty": "Machine: 2 yr · Laser: 3 yr",
      "Container": "1 × 40HQ"
    }
  },

  // ──────────────────────────────────────────────────────────
  // PLATE CUTTING – 4015 E & PRO
  // ──────────────────────────────────────────────────────────
  {
    id: "4015E-3",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 4015E",
    subtitle: "3 kW · 4×1.5 m",
    icon: "⚡",
    image: "profucts/SMART4015E.png",
    dealerPrice: 15300,
    endPrice: 19890,
    currency: "EUR",
    specs: {
      "Laser Power": "3 kW",
      "Cutting Table": "4,064 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS03K",
      "CNC System": "HGSTAR XC-3000",
      "Servo & Driver": "Delta",
      "Max Speed": "80 m/min · 0.8G",
      "Display": "22-inch screen",
      "Container": "1 × 20GP"
    }
  },
  {
    id: "4015E-6",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 4015E",
    subtitle: "6 kW · 4×1.5 m",
    icon: "⚡",
    image: "profucts/SMART4015E.png",
    dealerPrice: 20500,
    endPrice: 26650,
    currency: "EUR",
    specs: {
      "Laser Power": "6 kW",
      "Cutting Table": "4,064 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS06K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Delta",
      "Display": "22-inch screen",
      "Container": "1 × 20GP"
    }
  },

  // ──────────────────────────────────────────────────────────
  // PLATE CUTTING – 4020 PRO
  // ──────────────────────────────────────────────────────────
  {
    id: "4020PRO-6",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 4020 PRO",
    subtitle: "6 kW · 4×2 m",
    icon: "🔴",
    image: "profucts/SMART4020 PRO.png",
    dealerPrice: 37600,
    endPrice: 48880,
    currency: "EUR",
    specs: {
      "Laser Power": "6 kW",
      "Cutting Table": "4,064 × 2,032 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS06K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40FR"
    }
  },
  {
    id: "4020PRO-12",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 4020 PRO",
    subtitle: "12 kW · 4×2 m",
    badge: "High Power",
    icon: "⚙️",
    image: "profucts/SMART4020 PRO.png",
    dealerPrice: 52500,
    endPrice: 68250,
    currency: "EUR",
    specs: {
      "Laser Power": "12 kW",
      "Cutting Table": "4,064 × 2,032 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS12K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40FR"
    }
  },

  // ──────────────────────────────────────────────────────────
  // PLATE CUTTING – 6015 / 6025 PRO
  // ──────────────────────────────────────────────────────────
  {
    id: "6015E-3",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart E",
    model: "SMART 6015E",
    subtitle: "3 kW · 6×1.5 m",
    icon: "⚡",
    image: "profucts/SMART6015E.png",
    dealerPrice: 18550,
    endPrice: 24115,
    currency: "EUR",
    specs: {
      "Laser Power": "3 kW",
      "Cutting Table": "6,096 × 1,524 mm",
      "Laser Brand": "Raycus CE",
      "CNC System": "HGSTAR XC-3000",
      "Servo & Driver": "Delta",
      "Max Speed": "80 m/min · 0.8G",
      "Display": "22-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "6025PRO-6",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 6025 PRO",
    subtitle: "6 kW · 6×2.5 m",
    badge: "Large Format",
    icon: "🔴",
    image: "profucts/SMART6025PRO.png",
    dealerPrice: 43750,
    endPrice: 56875,
    currency: "EUR",
    specs: {
      "Laser Power": "6 kW",
      "Cutting Table": "6,096 × 2,540 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS06K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40FR"
    }
  },
  {
    id: "6025PRO-30",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 6025 PRO",
    subtitle: "30 kW · 6×2.5 m",
    badge: "Ultra Power",
    icon: "⚙️",
    image: "profucts/SMART6025PRO.png",
    dealerPrice: 100600,
    endPrice: 130780,
    currency: "EUR",
    specs: {
      "Laser Power": "30 kW",
      "Cutting Table": "6,096 × 2,540 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS30K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Warranty": "Machine: 2 yr · Laser: 3 yr",
      "Container": "1 × 40FR"
    }
  },
  {
    id: "8025PRO-12",
    category: "cutting",
    categoryLabel: "Plate Cutting",
    series: "Smart Pro",
    model: "SMART 8025 PRO",
    subtitle: "12 kW · 8×2.5 m",
    badge: "XL Format",
    icon: "⚙️",
    image: "profucts/SMART 8025 PRO.png",
    dealerPrice: 63400,
    endPrice: 82420,
    currency: "EUR",
    specs: {
      "Laser Power": "12 kW",
      "Cutting Table": "8,128 × 2,540 mm",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS12K",
      "CNC System": "HGSTAR XC-6000",
      "Servo & Driver": "Inovance",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40FR + 1 × 40HQ"
    }
  },

  // ──────────────────────────────────────────────────────────
  // TUBE CUTTING – Smart Tube (2-chuck)
  // ──────────────────────────────────────────────────────────
  {
    id: "tube6015-1.5",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart Tube",
    model: "SMART-Tube 6015",
    subtitle: "1.5 kW · Ø20–230 mm",
    badge: "Economic",
    icon: "🔩",
    dealerPrice: 41500,
    endPrice: 53950,
    currency: "USD",
    specs: {
      "Laser Power": "1.5 kW",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BM111",
      "CNC System": "FSCUT3000",
      "Servo": "YASKAWA",
      "Max Load Length": "6,000 mm",
      "Max Blanking Length": "1,500 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Square Tube": "20×20–230×230 mm",
      "Max Load": "200 kg",
      "Unloading": "Simple rack",
      "Display": "24-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "tube6015-3",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart Tube",
    model: "SMART-Tube 6015",
    subtitle: "3 kW · Ø20–230 mm",
    icon: "🔩",
    dealerPrice: 44500,
    endPrice: 57850,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "Raycus CE",
      "CNC System": "FSCUT3000",
      "Servo": "YASKAWA",
      "Max Load Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Square Tube": "20×20–230×230 mm",
      "Max Load": "200 kg",
      "Display": "24-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "tube6015-6",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart Tube",
    model: "SMART-Tube 6015",
    subtitle: "6 kW · Ø20–230 mm",
    icon: "🔩",
    dealerPrice: 51500,
    endPrice: 66950,
    currency: "USD",
    specs: {
      "Laser Power": "6 kW",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BM06k",
      "CNC System": "FSCUT3000",
      "Servo": "YASKAWA",
      "Max Load Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Square Tube": "20×20–230×230 mm",
      "Valves": "2 × SMC low & high pressure",
      "Max Load": "200 kg",
      "Display": "24-inch screen",
      "Container": "1 × 40HQ"
    }
  },

  // ──────────────────────────────────────────────────────────
  // TUBE CUTTING – Smart TP (3-chuck / Advanced)
  // ──────────────────────────────────────────────────────────
  {
    id: "tp6030-3",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart TP (2-chuck)",
    model: "SMART-TP 6030",
    subtitle: "3 kW · Ø20–230 mm · 6m load",
    badge: "Advanced",
    icon: "🔩",
    dealerPrice: 63500,
    endPrice: 82550,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "Raycus CE",
      "CNC System": "FSCUT5000",
      "Servo": "YASKAWA",
      "Max Load Length": "6,000 mm",
      "Max Blanking Length": "3,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Square Tube": "20×20–230×230 mm",
      "Max Load": "300 kg",
      "Pipe Holder": "Servo holder",
      "Unloading": "Rack with feeler wheel + enclosed cover",
      "CAM Software": "Included Tubes-T",
      "Display": "24-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "tp6030-6",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart TP (2-chuck)",
    model: "SMART-TP 6030",
    subtitle: "6 kW · Ø20–230 mm · 6m load",
    icon: "🔩",
    dealerPrice: 70500,
    endPrice: 91650,
    currency: "USD",
    specs: {
      "Laser Power": "6 kW",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BM06k",
      "CNC System": "FSCUT5000",
      "Servo": "YASKAWA",
      "Max Load Length": "6,000 mm",
      "Max Blanking Length": "3,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Max Load": "300 kg",
      "Display": "24-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "tp6060-3",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart TP (3-chuck)",
    model: "SMART-TP 6060",
    subtitle: "3 kW · Ø20–230 mm · Full 6m blanking",
    badge: "3-Chuck",
    icon: "🔩",
    dealerPrice: 120000,
    endPrice: 156000,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "Raycus CE",
      "CNC System": "FSCUT5000",
      "Servo": "YASKAWA",
      "Max Load Length": "6,000 mm",
      "Max Blanking Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Square Tube": "20×20–230×230 mm",
      "Max Load": "300 kg",
      "Unloading": "Floating plate system + enclosed cover",
      "CAM Software": "Included Tubes-T",
      "Display": "24-inch screen",
      "Container": "2–3 × 40HQ"
    }
  },
  {
    id: "tp1212F-12",
    category: "tube",
    categoryLabel: "Tube Cutting",
    series: "Smart TP Heavy Tube",
    model: "SMART-TP 1212F",
    subtitle: "12 kW · 12 m load · Heavy Duty",
    badge: "Heavy Duty",
    icon: "⚙️",
    dealerPrice: 261000,
    endPrice: 339300,
    currency: "USD",
    specs: {
      "Laser Power": "12 kW",
      "Laser Brand": "Raycus CE",
      "Cutting Head": "Raytools BS12K",
      "CNC System": "FSCUT5000",
      "Servo": "YASKAWA",
      "Max Load Length": "12,000 mm",
      "Max Blanking Length": "12,000 mm",
      "Tube Diameter": "Ø 20–350 mm",
      "Square Tube": "20×20–350×350 mm",
      "Max Load": "1,200 kg",
      "Unloading": "Floating plate + servo holder",
      "Container": "4 × 40HQ"
    }
  },

  // ──────────────────────────────────────────────────────────
  // COMBINED PLATE+TUBE
  // ──────────────────────────────────────────────────────────
  {
    id: "3015T-1.5",
    category: "combo",
    categoryLabel: "Combined Machine",
    series: "Smart T",
    model: "SMART 3015-T",
    subtitle: "1.5 kW · Plate 3×1.5 m + Tube Ø20–230 mm",
    badge: "2-in-1",
    icon: "🔄",
    dealerPrice: 35000,
    endPrice: 45500,
    currency: "USD",
    specs: {
      "Laser Power": "1.5 kW",
      "Laser Brand": "Raycus",
      "Cutting Table": "3,048 × 1,524 mm",
      "Max Tube Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Cutting Head": "Raytools BM111",
      "CNC System": "Cypcut, FSCUT3000",
      "Servo": "Yaskawa",
      "Exchange Table": "No",
      "Display": "22-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "3015T-3",
    category: "combo",
    categoryLabel: "Combined Machine",
    series: "Smart T",
    model: "SMART 3015-T",
    subtitle: "3 kW · Plate 3×1.5 m + Tube Ø20–230 mm",
    icon: "🔄",
    dealerPrice: 38000,
    endPrice: 49400,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "Raycus",
      "Cutting Table": "3,048 × 1,524 mm",
      "Max Tube Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "CNC System": "Cypcut, FSCUT3000",
      "Servo": "Yaskawa",
      "Display": "22-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "3015PROT-3",
    category: "combo",
    categoryLabel: "Combined Machine",
    series: "Smart Pro-T",
    model: "SMART 3015 PRO-T",
    subtitle: "3 kW · Pro Plate + Tube · Full Enclosure",
    badge: "Pro 2-in-1",
    icon: "🔄",
    dealerPrice: 53000,
    endPrice: 68900,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "Raycus",
      "Cutting Table": "3,048 × 1,524 mm",
      "Max Tube Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "CNC System": "Cypcut, FSCUT3000",
      "Servo": "Yaskawa",
      "Exchange Table": "Yes",
      "CE Cover": "Yes",
      "Safety Cover (Tube)": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40HQ"
    }
  },
  {
    id: "4015PROT-6",
    category: "combo",
    categoryLabel: "Combined Machine",
    series: "Smart Pro-T",
    model: "SMART 4015 PRO-T",
    subtitle: "6 kW · Pro Plate 4×1.5 m + Tube",
    icon: "🔄",
    dealerPrice: 62500,
    endPrice: 81250,
    currency: "USD",
    specs: {
      "Laser Power": "6 kW",
      "Laser Brand": "Raycus",
      "Cutting Table": "4,064 × 1,524 mm",
      "Max Tube Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "Cutting Head": "Raytools BM06K",
      "CNC System": "Cypcut, FSCUT3000",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40HQ + 1 × 20GP"
    }
  },
  {
    id: "6025PROT-6",
    category: "combo",
    categoryLabel: "Combined Machine",
    series: "Smart Pro-T",
    model: "SMART 6025 PRO-T",
    subtitle: "6 kW · Pro Plate 6×2.5 m + Tube",
    badge: "Large Format",
    icon: "🔄",
    dealerPrice: 82500,
    endPrice: 107250,
    currency: "USD",
    specs: {
      "Laser Power": "6 kW",
      "Laser Brand": "Raycus",
      "Cutting Table": "6,096 × 2,540 mm",
      "Max Tube Length": "6,000 mm",
      "Tube Diameter": "Ø 20–230 mm",
      "CNC System": "Cypcut, FSCUT3000",
      "Exchange Table": "Yes",
      "Camera": "2 pcs",
      "Display": "27-inch screen",
      "Container": "1 × 40FR + 1 × 20GP"
    }
  },

  // ──────────────────────────────────────────────────────────
  // WELDING
  // ──────────────────────────────────────────────────────────
  {
    id: "HW1500S",
    category: "welding",
    categoryLabel: "Laser Welding",
    series: "Smart HW",
    model: "Smart HW 1500S",
    subtitle: "1.5 kW · Raycus CE Laser",
    badge: "Classic",
    icon: "🔥",
    dealerPrice: 4500,
    endPrice: 6500,
    currency: "USD",
    specs: {
      "Laser Power": "1.5 kW",
      "Laser Brand": "Raycus CE",
      "Welding Head": "Suplaser",
      "Wire Feeder": "Yes",
      "Cooling": "S&A water chiller",
      "Wavelength": "1,080 nm",
      "Frequency": "20–5,000 Hz",
      "Focal Length": "120 mm",
      "Gas Shield": "N₂ or Ar",
      "Fiber Length": "10 m / 20 m",
      "Included": "30 nozzles, 10 lenses, 2 glasses, wire coil, helmet",
      "Power Supply": "AC220V 50/60Hz"
    }
  },
  {
    id: "HW2000S",
    category: "welding",
    categoryLabel: "Laser Welding",
    series: "Smart HW",
    model: "Smart HW 2000S",
    subtitle: "2 kW · Raycus CE Laser",
    icon: "🔥",
    dealerPrice: 5500,
    endPrice: 9100,
    currency: "USD",
    specs: {
      "Laser Power": "2 kW",
      "Laser Brand": "Raycus CE",
      "Welding Head": "Suplaser",
      "Wire Feeder": "Yes",
      "Cooling": "S&A water chiller",
      "Wavelength": "1,080 nm",
      "Gas Shield": "N₂ or Ar",
      "Fiber Length": "10 m / 20 m",
      "Power Supply": "AC220V 50/60Hz"
    }
  },
  {
    id: "HW3000S",
    category: "welding",
    categoryLabel: "Laser Welding",
    series: "Smart HW",
    model: "Smart HW 3000S",
    subtitle: "3 kW · Raycus CE Laser",
    icon: "🔥",
    dealerPrice: 7000,
    endPrice: 11700,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "Raycus CE",
      "Welding Head": "Suplaser",
      "Wire Feeder": "Yes",
      "Cooling": "S&A water chiller",
      "Wavelength": "1,080 nm",
      "Gas Shield": "N₂ or Ar",
      "Power Supply": "AC380V 50/60Hz"
    }
  },
  {
    id: "HW1500E",
    category: "welding",
    categoryLabel: "Laser Welding",
    series: "Smart HW",
    model: "Smart HW 1500E",
    subtitle: "1.5 kW · HGSTAR Laser · Economy",
    badge: "Economy",
    icon: "🔥",
    dealerPrice: 4000,
    endPrice: 5850,
    currency: "USD",
    specs: {
      "Laser Power": "1.5 kW",
      "Laser Brand": "HGSTAR",
      "Welding Head": "Suplaser",
      "Wire Feeder": "Yes",
      "Cooling": "S&A water chiller",
      "Gas Shield": "N₂ or Ar",
      "Power Supply": "AC220V 50/60Hz"
    }
  },
  {
    id: "HW3000E",
    category: "welding",
    categoryLabel: "Laser Welding",
    series: "Smart HW",
    model: "Smart HW 3000E",
    subtitle: "3 kW · HGSTAR Laser · Economy",
    icon: "🔥",
    dealerPrice: 6500,
    endPrice: 10400,
    currency: "USD",
    specs: {
      "Laser Power": "3 kW",
      "Laser Brand": "HGSTAR",
      "Welding Head": "Suplaser",
      "Wire Feeder": "Yes",
      "Cooling": "S&A water chiller",
      "Gas Shield": "N₂ or Ar",
      "Power Supply": "AC380V 50/60Hz"
    }
  },

  // ──────────────────────────────────────────────────────────
  // CLEANING
  // ──────────────────────────────────────────────────────────
  {
    id: "HC1500",
    category: "cleaning",
    categoryLabel: "Laser Cleaning",
    series: "Smart HC",
    model: "Smart HC-1500",
    subtitle: "1.5 kW CW · Continuous Wave",
    badge: "CW",
    icon: "✨",
    dealerPrice: 7000,
    endPrice: 9100,
    currency: "USD",
    specs: {
      "Laser Power": "1.5 kW (CW)",
      "Laser Brand": "Raycus CE",
      "Cleaning Head": "HGSTAR",
      "Cooling": "S&A water chiller",
      "Scanning Range": "5–120 mm (adjustable)",
      "Focal Length": "160 mm (optional up to 500 mm)",
      "Depth of Focus": "max 10 mm",
      "Fiber Length": "5–10 m",
      "Operating Temp": "5–40°C",
      "Applications": "Derusting, oil cleaning, coating removal, weld cleaning",
      "Power Supply": "220V/380V 50/60Hz"
    }
  },
  {
    id: "HC2000",
    category: "cleaning",
    categoryLabel: "Laser Cleaning",
    series: "Smart HC",
    model: "Smart HC-2000",
    subtitle: "2 kW CW · Continuous Wave",
    icon: "✨",
    dealerPrice: 9000,
    endPrice: 11700,
    currency: "USD",
    specs: {
      "Laser Power": "2 kW (CW)",
      "Laser Brand": "Raycus CE",
      "Cleaning Head": "HGSTAR",
      "Cooling": "S&A water chiller",
      "Scanning Range": "5–120 mm (adjustable)",
      "Focal Length": "160 mm",
      "Fiber Length": "5–10 m",
      "Power Supply": "220V/380V 50/60Hz"
    }
  },
  {
    id: "HP300",
    category: "cleaning",
    categoryLabel: "Laser Cleaning",
    series: "Smart HP",
    model: "Smart HP-300",
    subtitle: "300 W Pulsed · JPT Laser",
    badge: "Pulsed",
    icon: "✨",
    dealerPrice: 10500,
    endPrice: 13650,
    currency: "USD",
    specs: {
      "Laser Power": "300 W (pulsed)",
      "Laser Brand": "JPT",
      "Cleaning Head": "HGSTAR",
      "Cooling": "S&A water chiller",
      "Speed": "≤ 10,000 mm/s",
      "Mode": "Manual / Auto",
      "Working Distance": "160 mm (std), 210/250/300 mm optional",
      "Fiber Length": "4.5 m / 10 m",
      "Operating Temp": "0–40°C",
      "Power Supply": "220V 50kHz"
    }
  },
  {
    id: "HP500",
    category: "cleaning",
    categoryLabel: "Laser Cleaning",
    series: "Smart HP",
    model: "Smart HP-500",
    subtitle: "500 W Pulsed · JPT Laser",
    badge: "High Power Pulsed",
    icon: "✨",
    dealerPrice: 25000,
    endPrice: 32500,
    currency: "USD",
    specs: {
      "Laser Power": "500 W (pulsed)",
      "Laser Brand": "JPT",
      "Cleaning Head": "HGSTAR",
      "Cooling": "S&A water chiller",
      "Speed": "≤ 10,000 mm/s",
      "Mode": "Manual / Auto",
      "Working Distance": "160 mm standard",
      "Fiber Length": "4.5 m / 10 m",
      "Power Supply": "380V 50kHz"
    }
  },

  // ──────────────────────────────────────────────────────────
  // MARKING
  // ──────────────────────────────────────────────────────────
  {
    id: "HM20F",
    category: "marking",
    categoryLabel: "Laser Marking",
    series: "Smart HMP",
    model: "SMART HM-20F",
    subtitle: "20 W Fiber · EZCAD Software",
    badge: "Entry",
    icon: "🎯",
    dealerPrice: 2000,
    endPrice: 2600,
    currency: "USD",
    specs: {
      "Laser Power": "20 W",
      "Laser Brand": "Raycus",
      "Wavelength": "1,064 nm (Fiber)",
      "Software": "EZCAD",
      "Marking Area": "110 × 110 mm",
      "Marking Speed": "≤ 7,000 mm/s",
      "Cooling": "Air cooling",
      "Cover": "No",
      "Warranty": "2 years",
      "File Formats": ".ai, .plt, .dxf",
      "Power Supply": "220V 50/60Hz"
    }
  },
  {
    id: "HM30F",
    category: "marking",
    categoryLabel: "Laser Marking",
    series: "Smart HMP",
    model: "SMART HM-30F",
    subtitle: "30 W Fiber · EZCAD Software",
    icon: "🎯",
    dealerPrice: 2500,
    endPrice: 3250,
    currency: "USD",
    specs: {
      "Laser Power": "30 W",
      "Laser Brand": "Raycus",
      "Wavelength": "1,064 nm (Fiber)",
      "Software": "EZCAD",
      "Marking Area": "110 × 110 mm",
      "Marking Speed": "≤ 7,000 mm/s",
      "Cooling": "Air cooling",
      "Power Supply": "220V 50/60Hz"
    }
  },
  {
    id: "HM50F",
    category: "marking",
    categoryLabel: "Laser Marking",
    series: "Smart HMP",
    model: "SMART HM-50F",
    subtitle: "50 W Fiber · EZCAD Software",
    icon: "🎯",
    dealerPrice: 3000,
    endPrice: 3900,
    currency: "USD",
    specs: {
      "Laser Power": "50 W",
      "Laser Brand": "Raycus",
      "Wavelength": "1,064 nm (Fiber)",
      "Software": "EZCAD",
      "Marking Area": "110 × 110 mm",
      "Marking Speed": "≤ 7,000 mm/s",
      "Cooling": "Air cooling",
      "Power Supply": "220V 50/60Hz"
    }
  },
  {
    id: "HM20F-hand",
    category: "marking",
    categoryLabel: "Laser Marking",
    series: "Smart HMP",
    model: "SMART HM-20F Handheld",
    subtitle: "20 W · Handheld · HGSTAR Laser",
    badge: "Handheld",
    icon: "🎯",
    dealerPrice: 2500,
    endPrice: 3250,
    currency: "USD",
    specs: {
      "Laser Power": "20 W",
      "Laser Brand": "HGSTAR",
      "Software": "HGSTAR",
      "Marking Area": "50 × 50 mm",
      "Type": "Handheld portable",
      "Warranty": "2 years",
      "Power Supply": "220V 50/60Hz"
    }
  }
];

// Category → grid element mapping
const CATEGORY_MAP = {
  cutting:  "cuttingGrid",
  tube:     "tubeGrid",
  combo:    "comboGrid",
  welding:  "weldingGrid",
  cleaning: "cleaningGrid",
  marking:  "markingGrid"
};

// Placeholder SVG images per category (inline SVG data URIs)
const CATEGORY_ICONS = {
  cutting:  "⚙️",
  tube:     "🔩",
  combo:    "🔄",
  welding:  "🔥",
  cleaning: "✨",
  marking:  "🎯"
};
