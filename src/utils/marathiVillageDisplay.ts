const villageNames: Record<string, string> = {
  loni: "लोणी",
};

const localNames: Record<string, string> = {
  rahata: "राहाता",
  ahilyanagar: "अहिल्यानगर",
  maharashtra: "महाराष्ट्र",
};

const officialNames: Record<string, string> = {
  "alka raskar": "अलका रासकर",
  "arun gunjal": "अरुण गुंजाळ",
  "updated test official": "अपडेटेड टेस्ट अधिकारी",
};

const designations: Record<string, string> = {
  "gram sevak": "ग्रामसेवक",
  sarpanch: "सरपंच",
  "up-sarpanch": "उपसरपंच",
  "other gram panchayat official": "इतर ग्रामपंचायत पदाधिकारी",
};

function lookup(map: Record<string, string>, value: string | null | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (/[\u0900-\u097f]/.test(trimmed)) return trimmed;
  return map[trimmed.toLocaleLowerCase("en-IN")] ?? trimmed;
}

export const marathiVillageName = (value: string | null | undefined) => lookup(villageNames, value);
export const marathiLocationName = (value: string | null | undefined) => lookup(localNames, value);
export const marathiOfficialName = (value: string | null | undefined) => lookup(officialNames, value);
export const marathiDesignation = (value: string | null | undefined) => lookup(designations, value);
