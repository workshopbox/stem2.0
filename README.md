# DAP8 Location QR Code Generator

A mobile-friendly web application for generating QR codes for bag locations at DAP8 fulfillment center.

## Features

- **7,929 Locations**: All STACKING_AREA locations from the equipment database are hardcoded into the app
- **Autocomplete Search**: Start typing a location and get instant suggestions
- **Keyboard Navigation**: Use arrow keys to navigate suggestions, Enter to select
- **QR Code Generation**: Instantly generates QR codes for valid location codes
- **Download QR Codes**: Save generated QR codes as PNG images
- **Mobile Optimized**: Fully responsive design for phones and tablets
- **Offline Ready**: All location data is embedded in the application

## How to Use

1. Open `index.html` in any modern web browser
2. Enter a location code (e.g., `A1-1A`)
3. Use autocomplete suggestions or press "Generate QR Code"
4. Scan or download the generated QR code

## Files Structure

```
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # Application logic and QR generation
└── locations_data.js   # Embedded location database (7,929 locations)
```

## Supported Locations

The app includes all STACKING_AREA locations from the DAP8 equipment database, including:
- Standard locations (e.g., A1-1A, A4-2J)
- AA locations (e.g., AA_A15, AA_B32)
- AB locations (e.g., AB_B60, AB_B143)
- RB locations (e.g., RB_A8)
- And many more...

## Example Locations

- A1-1A → 20c7e226-d523-56e2-330e-b1dfc3dab518
- A1-3B → 00c7e226-d5bc-7c5f-f3cb-ea08a7a52711
- AA_A15 → 00c7e4f3-6afc-45db-1a3d-aa201724167e

## Browser Compatibility

Works on:
- Chrome/Edge (Desktop & Mobile)
- Firefox (Desktop & Mobile)
- Safari (Desktop & Mobile)
- Any modern browser with JavaScript enabled

## No Installation Required

Just open the HTML file - no server, no dependencies, no installation needed!

---

Created for DAP8 Operations Team
