// src/data/campaignsData.ts

export interface Campaign {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
  raised: number;
  goal: number;
  donors: number;
  daysLeft: number;
  category: string;
  story: string;
  documents: string[];
}

export const campaignsData: Campaign[] = [
  {
    id: 1,
    imageUrl: "/baby.webp",
    title: "Save Baby Ayesha's Heart Surgery",
    description: "6-month-old Ayesha was born with a critical heart defect. She needs life-saving surgery within weeks.",
    raised: 620000,
    goal: 900000,
    donors: 1829,
    daysLeft: 8,
    category: "Medical Emergency",
    story: "Baby Ayesha is only 6 months old, but her little heart is fighting a big battle... (full story here)",
    documents: [
      "Echocardiogram Report - AFIC Rawalpindi",
      "Pediatric Cardiologist Consultation Letter",
      "Surgery Cost Estimate - Aga Khan Hospital",
      "Father's CNIC & Income Proof"
    ]
  },
  {
    id: 2,
    imageUrl: "/baloch.jpg",
    title: "Rebuild Homes After Balochistan Floods",
    description: "Hundreds of families lost everything in recent floods. Help us provide shelter, food, and hope.",
    raised: 1850000,
    goal: 3000000,
    donors: 5421,
    daysLeft: 25,
    category: "Disaster Relief",
    story: "In August 2024, devastating flash floods swept through District Kech and Gwadar...",
    documents: [
      "NDND Damage Assessment Report (Verified)",
      "List of 158 Affected Families with CNICs",
      "Photos of Destroyed Homes (Before/After)",
      "Local DC Office Verification Letter"
    ]
  },
  {
    id: 3,
    imageUrl: "/kidney.jpg",
    title: "Support Ahmed's Kidney Transplant",
    description: "Ahmed, a 29-year-old teacher, is on dialysis and urgently needs a kidney transplant to survive.",
    raised: 1250000,
    goal: 2000000,
    donors: 389,
    daysLeft: 18,
    category: "Medical Emergency",
    story: "Ahmed teaches Class 5 at a government school in Faisalabad...",
    documents: [
      "Nephrologist Report - PKLI Lahore",
      "HLA Matching Report (Brother as Donor)",
      "Transplant Surgery Quotation - PKLI"
    ]
  },
  {
    id: 4,
    imageUrl: "/water.jpg",
    title: "Clean Water for Village Shikarpur",
    description: "300 families drink contaminated water daily. One water filtration plant can change their lives forever.",
    raised: 420000,
    goal: 750000,
    donors: 912,
    daysLeft: 14,
    category: "Water & Sanitation",
    story: "In Village Ibrahim Chandio near Shikarpur, over 300 families drink brown contaminated water...",
    documents: [
      "Water Quality Test Report (PCRWR)",
      "Village Union Council Verification",
      "RO Plant Quotation with Solar System"
    ]
  },
  {
    id: 5,
    imageUrl: "/education.jpg",
    title: "Help Zainab Continue Her Education",
    description: "Bright student from a low-income family. Your support will fund her university fees for 4 years.",
    raised: 280000,
    goal: 600000,
    donors: 467,
    daysLeft: 30,
    category: "Education",
    story: "Zainab is the first girl in her family and entire mohalla in Lyari to score 92% in Matric...",
    documents: [
      "Matric Result Card (92% - A+ Grade)",
      "College Admission & Fee Challan",
      "Father's Income Certificate (Security Guard)"
    ]
  },
];

// Optional: default export if you prefer
export default campaignsData;