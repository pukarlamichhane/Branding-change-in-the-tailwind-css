require("dotenv").config();
const fs = require("fs");
const path = require("path");

const brandingPath = path.resolve(__dirname, "branding", "branding.json");

if (!fs.existsSync(brandingPath)) {
  throw new Error("❌ branding.json not found in /branding folder.");
}

const brandingData = JSON.parse(fs.readFileSync(brandingPath, "utf-8"));
const activeBrand = process.env.VITE_BRAND || brandingData.default;

if (!brandingData.brands || !brandingData.brands[activeBrand]) {
  throw new Error(`❌ Brand '${activeBrand}' not found in branding.json.`);
}

const brandColors = brandingData.brands[activeBrand];

module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: brandColors.primary,
        secondary: brandColors.secondary,
        accent: brandColors.accent,
        tertiary: brandColors.tertiary,
      },
    },
  },
  plugins: [],
};
