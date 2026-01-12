// DOM Elements
const locationInput = document.getElementById('locationInput');
const generateBtn = document.getElementById('generateBtn');
const resultSection = document.getElementById('resultSection');
const locationName = document.getElementById('locationName');
const resourceId = document.getElementById('resourceId');
const qrcodeDiv = document.getElementById('qrcode');
const errorMessage = document.getElementById('errorMessage');
const downloadBtn = document.getElementById('downloadBtn');
const suggestionsDiv = document.getElementById('suggestions');

let currentQRCode = null;
let selectedSuggestionIndex = -1;
let filteredSuggestions = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {
    // Generate button click
    generateBtn.addEventListener('click', generateQRCode);
    
    // Enter key on input
    locationInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            if (selectedSuggestionIndex >= 0 && filteredSuggestions.length > 0) {
                selectSuggestion(filteredSuggestions[selectedSuggestionIndex]);
            } else {
                generateQRCode();
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            navigateSuggestions(1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            navigateSuggestions(-1);
        } else if (e.key === 'Escape') {
            hideSuggestions();
        }
    });
    
    // Input change for autocomplete
    locationInput.addEventListener('input', handleInputChange);
    
    // Download button
    downloadBtn.addEventListener('click', downloadQRCode);
    
    // Click outside to close suggestions
    document.addEventListener('click', (e) => {
        if (!locationInput.contains(e.target) && !suggestionsDiv.contains(e.target)) {
            hideSuggestions();
        }
    });
}

function handleInputChange() {
    const query = locationInput.value.trim().toUpperCase();
    
    if (query.length === 0) {
        hideSuggestions();
        return;
    }
    
    // Filter locations
    filteredSuggestions = Object.keys(LOCATIONS_DATA).filter(location => 
        location.toUpperCase().includes(query)
    ).slice(0, 10); // Limit to 10 suggestions
    
    if (filteredSuggestions.length > 0) {
        showSuggestions(filteredSuggestions);
    } else {
        hideSuggestions();
    }
    
    selectedSuggestionIndex = -1;
}

function showSuggestions(suggestions) {
    suggestionsDiv.innerHTML = '';
    
    suggestions.forEach((location, index) => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.textContent = location;
        item.addEventListener('click', () => selectSuggestion(location));
        suggestionsDiv.appendChild(item);
    });
    
    suggestionsDiv.classList.add('show');
}

function hideSuggestions() {
    suggestionsDiv.classList.remove('show');
    selectedSuggestionIndex = -1;
}

function navigateSuggestions(direction) {
    if (filteredSuggestions.length === 0) return;
    
    // Remove previous highlight
    const items = suggestionsDiv.querySelectorAll('.suggestion-item');
    if (selectedSuggestionIndex >= 0 && selectedSuggestionIndex < items.length) {
        items[selectedSuggestionIndex].classList.remove('highlight');
    }
    
    // Update index
    selectedSuggestionIndex += direction;
    if (selectedSuggestionIndex < 0) {
        selectedSuggestionIndex = filteredSuggestions.length - 1;
    } else if (selectedSuggestionIndex >= filteredSuggestions.length) {
        selectedSuggestionIndex = 0;
    }
    
    // Add new highlight
    if (selectedSuggestionIndex >= 0 && selectedSuggestionIndex < items.length) {
        items[selectedSuggestionIndex].classList.add('highlight');
        items[selectedSuggestionIndex].scrollIntoView({ block: 'nearest' });
    }
}

function selectSuggestion(location) {
    locationInput.value = location;
    hideSuggestions();
    generateQRCode();
}

function generateQRCode() {
    const location = locationInput.value.trim().toUpperCase();
    
    // Clear previous error
    errorMessage.style.display = 'none';
    
    if (!location) {
        showError('Please enter a location code');
        return;
    }
    
    // Check if location exists
    if (!LOCATIONS_DATA[location]) {
        showError(`Location "${location}" not found in the system`);
        resultSection.style.display = 'none';
        return;
    }
    
    // Get resource ID
    const resourceID = LOCATIONS_DATA[location];
    
    // Clear previous QR code
    qrcodeDiv.innerHTML = '';
    
    // Generate new QR code
    currentQRCode = new QRCode(qrcodeDiv, {
        text: resourceID,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
    
    // Update result section
    locationName.textContent = location;
    resourceId.textContent = resourceID;
    resultSection.style.display = 'block';
    
    // Scroll to result
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    
    hideSuggestions();
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

function downloadQRCode() {
    const canvas = qrcodeDiv.querySelector('canvas');
    if (!canvas) {
        showError('No QR code to download');
        return;
    }
    
    const location = locationName.textContent;
    
    // Convert canvas to blob
    canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `QR_${location}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    });
}

// Add touch event support for mobile
let touchStartY = 0;
locationInput.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
});

locationInput.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY - touchEndY;
    
    // Swipe up to show suggestions
    if (diff > 50 && locationInput.value.trim()) {
        handleInputChange();
    }
});
