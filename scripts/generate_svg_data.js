const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('india.svg', 'utf8');
const pathRegex = /<path[^>]+d="([^"]+)"/g;
let match;
let paths = [];

const stateMeta = [
  { id: "andaman-nicobar", name: "Andaman & Nicobar", code: "AN", region: "Island UT" }, // 0
  { id: "andhrapradesh", name: "Andhra Pradesh", code: "AP", region: "South" }, // 1
  { id: "arunachalpradesh", name: "Arunachal Pradesh", code: "AR", region: "Northeast" }, // 2
  { id: "assam", name: "Assam", code: "AS", region: "Northeast" }, // 3
  { id: "bihar", name: "Bihar", code: "BR", region: "East" }, // 4
  { id: "chandigarh", name: "Chandigarh", code: "CH", region: "North UT" }, // 5
  { id: "chhattisgarh", name: "Chhattisgarh", code: "CG", region: "Central" }, // 6
  { id: "damandiu", name: "Daman & Diu", code: "DD", region: "West UT" }, // 7
  { id: "delhi", name: "Delhi NCR", code: "DL", region: "North" }, // 8
  { id: "dadranagar", name: "Dadra & Nagar Haveli", code: "DN", region: "West UT" }, // 9
  { id: "goa", name: "Goa", code: "GA", region: "West" }, // 10
  { id: "gujarat", name: "Gujarat", code: "GJ", region: "West" }, // 11
  { id: "himachalpradesh", name: "Himachal Pradesh", code: "HP", region: "North" }, // 12
  { id: "haryana", name: "Haryana", code: "HR", region: "North" }, // 13
  { id: "jharkhand", name: "Jharkhand", code: "JH", region: "East" }, // 14
  { id: "jammu-kashmir-ladakh", name: "Jammu & Kashmir / Ladakh", code: "JK", region: "North" }, // 15
  { id: "karnataka", name: "Karnataka", code: "KA", region: "South" }, // 16
  { id: "kerala", name: "Kerala", code: "KL", region: "South" }, // 17
  { id: "lakshadweep", name: "Lakshadweep", code: "LD", region: "Island UT" }, // 18
  { id: "maharashtra", name: "Maharashtra", code: "MH", region: "West" }, // 19
  { id: "meghalaya", name: "Meghalaya", code: "ML", region: "Northeast" }, // 20
  { id: "manipur", name: "Manipur", code: "MN", region: "Northeast" }, // 21
  { id: "madhyapradesh", name: "Madhya Pradesh", code: "MP", region: "Central" }, // 22
  { id: "mizoram", name: "Mizoram", code: "MZ", region: "Northeast" }, // 23
  { id: "nagaland", name: "Nagaland", code: "NL", region: "Northeast" }, // 24
  { id: "odisha", name: "Odisha", code: "OD", region: "East" }, // 25
  { id: "punjab", name: "Punjab", code: "PB", region: "North" }, // 26
  { id: "puducherry", name: "Puducherry", code: "PY", region: "South UT" }, // 27
  { id: "rajasthan", name: "Rajasthan", code: "RJ", region: "North-West" }, // 28
  { id: "sikkim", name: "Sikkim", code: "SK", region: "Northeast" }, // 29
  { id: "telangana", name: "Telangana", code: "TG", region: "South" }, // 30
  { id: "tamilnadu", name: "Tamil Nadu", code: "TN", region: "South" }, // 31
  { id: "tripura", name: "Tripura", code: "TR", region: "Northeast" }, // 32
  { id: "uttarpradesh", name: "Uttar Pradesh", code: "UP", region: "North" }, // 33
  { id: "uttarakhand", name: "Uttarakhand", code: "UK", region: "North" }, // 34
  { id: "westbengal", name: "West Bengal", code: "WB", region: "East" }, // 35
];

let idx = 0;
while ((match = pathRegex.exec(content)) !== null) {
  const d = match[1];
  const nums = d.match(/[-+]?[0-9]*\.?[0-9]+/g).map(Number);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < nums.length; i += 2) {
    const x = nums[i];
    const y = nums[i+1];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const cx = Number(((minX + maxX) / 2).toFixed(1));
  const cy = Number(((minY + maxY) / 2).toFixed(1));
  const meta = stateMeta[idx] || { id: `state-${idx}`, name: `Region ${idx}`, code: `S${idx}`, region: "Other" };

  paths.push({
    idx,
    id: meta.id,
    name: meta.name,
    code: meta.code,
    region: meta.region,
    cx,
    cy,
    minX: Math.round(minX),
    maxX: Math.round(maxX),
    minY: Math.round(minY),
    maxY: Math.round(maxY),
    d
  });
  idx++;
}

const fileHeader = `// High-Precision Vector Geometry of India States & UTs
// Derived accurately from official surveyor vector cartography
export interface IndiaStatePath {
  idx: number;
  id: string;
  name: string;
  code: string;
  region: string;
  cx: number;
  cy: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  d: string;
}

export const INDIA_SVG_VIEWBOX = "0 0 2500 2843";

export const INDIA_STATE_PATHS: IndiaStatePath[] = ${JSON.stringify(paths, null, 2)};
`;

if (!fs.existsSync('src/lib/geo')) {
  fs.mkdirSync('src/lib/geo', { recursive: true });
}

fs.writeFileSync('src/lib/geo/indiaSvgData.ts', fileHeader, 'utf8');

// Also copy india.svg to public/india.svg
fs.copyFileSync('india.svg', 'public/india.svg');
console.log('Successfully generated src/lib/geo/indiaSvgData.ts and copied to public/india.svg.');
