// src/lib/colors.js
export const cssVarToHsl = (varName, fallback = "hsl(0 0% 0%)") => {
    if (typeof window === "undefined") return fallback;
  
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim();
  
    if (!value) return fallback;
  
    // CSS variable format: "32 95% 55%"
    return `hsl(${value})`;
  };
  