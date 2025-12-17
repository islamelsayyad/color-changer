# Color Changer

A simple, interactive web application that generates and displays random colors. Start the color animation, copy color codes to your clipboard, and watch the dynamic background changes.

## Features

- 🎨 **Random Color Generation** - Generates random hex colors automatically
- ▶️ **Start/Stop Controls** - Toggle color animation on and off with a single button
- 📋 **Copy to Clipboard** - Click on the color code to copy it instantly
- 💾 **Local Storage** - Saves your last selected color and restores it on page reload
- ⏱️ **Smooth Transitions** - Elegant color animations with 1.2s ease-in-out transitions
- 📱 **Responsive Design** - Works seamlessly on all device sizes
- ✨ **Modern UI** - Stylish button with hover and active states

## How to Use

1. **Start Animation** - Click the red "Start" button to begin generating random colors
   - Colors change every 2.5 seconds
2. **Copy Color Code** - Click on the color code displayed at the bottom left to copy the hex value
3. **Stop Animation** - Click the "Stop" button to pause color generation
4. **Auto-Save** - Your last selected color is automatically saved and will be restored when you reload the page

## Project Structure

```
├── index.html      # HTML structure
├── script.js       # JavaScript logic and event handlers
├── style.css       # Styling and animations
└── README.md       # Project documentation
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Styling and transitions
- **JavaScript (ES6)** - Dynamic functionality with:
  - Local Storage API for persistence
  - Clipboard API for copy functionality
  - Event listeners and interval management

## Getting Started

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start generating colors!

## Key Features Implementation

### Color Generation

Random hex colors are generated using `Math.random()` with a predefined character set (0-9, A-F).

### Color Management

- Colors update every 2.5 seconds when animation is active
- Current color is displayed as a hex code at the bottom left
- Color persists using browser's localStorage

### User Interactions

- **Button States** - Changes between "Start" and "Stop" with smooth transitions
- **Copy Feedback** - Displays "Copied!" message when color code is copied
- **Smooth Animations** - 1.2s ease-in-out background color transitions

## Browser Support

Works on all modern browsers that support:

- ES6 JavaScript
- Clipboard API
- Local Storage API
- CSS Transitions
