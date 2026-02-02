// Initial Colors from screenshot
const INITIAL_COLORS = [
  { hex: "4C1E4F", name: "Deep Purple", locked: false },
  { hex: "B5A886", name: "Khaki Beige", locked: false },
  { hex: "FEE1C7", name: "Soft Apricot", locked: false },
  { hex: "FA7E61", name: "Vibrant Coral", locked: false },
  { hex: "F44174", name: "Wild Strawberry", locked: false },
];

class ColorPaletteApp {
  constructor() {
    this.colors = [...INITIAL_COLORS];
    this.paletteContainer = document.getElementById("palette");
    this.init();
  }

  init() {
    this.renderColors();
    this.attachEventListeners();
  }

  generateRandomHex() {
    return Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
      .toUpperCase();
  }

  // A simple approximation for color names or placeholders
  // In a real app this would use a nearest-color library.
  getColorName(hex) {
    return "Custom Color";
  }

  // Calculate if text should be black or white based on background luminance
  getTextColor(hex) {
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? "#000000" : "#ffffff";
  }

  generateNewPalette() {
    this.colors = this.colors.map((color) => {
      if (color.locked) return color;
      const newHex = this.generateRandomHex();
      return {
        hex: newHex,
        name: this.getColorName(newHex), // Simplified for now
        locked: false,
      };
    });
    this.renderColors();
  }

  toggleLock(index) {
    this.colors[index].locked = !this.colors[index].locked;
    this.renderColors();
  }

  renderColors() {
    this.paletteContainer.innerHTML = "";

    this.colors.forEach((color, index) => {
      const column = document.createElement("div");
      column.className = "color-column";
      column.style.backgroundColor = "#" + color.hex;

      const textColor = this.getTextColor(color.hex);

      const lockIconClass = color.locked ? "fa-lock" : "fa-lock-open";
      const lockStateClass = color.locked ? "locked" : "";

      column.innerHTML = `
                <div class="color-info" style="color: ${textColor}">
                    <div class="hex-code">${color.hex}</div>
                    <div class="color-name" style="opacity: 0.7">${color.name}</div>
                    <button class="lock-btn ${lockStateClass}" data-index="${index}" style="color: ${textColor}">
                        <i class="fa-solid ${lockIconClass}"></i>
                    </button>
                </div>
            `;

      this.paletteContainer.appendChild(column);
    });

    // Re-attach specific listeners for buttons
    document.querySelectorAll(".lock-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent potentially triggering column click
        this.toggleLock(parseInt(btn.dataset.index));
      });
    });
  }

  attachEventListeners() {
    // Spacebar to generate
    document.addEventListener("keydown", (e) => {
      if (e.code === "Space") {
        e.preventDefault(); // Prevent scrolling
        this.generateNewPalette();
      }
    });

    // Mobile tap interaction could be added here
  }
}

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  new ColorPaletteApp();
});
