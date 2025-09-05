# Miami Heat Player Cards

A React application featuring interactive player profile cards for the Miami Heat basketball team, inspired by modern sports roster displays.

## Features

### 🏀 Interactive Player Cards
- **Player Information**: Name, position, jersey number, and team branding
- **Dynamic Theming**: Each player has a unique color scheme
- **Two-Way Contract Support**: Special labeling for two-way contract players

### 🎯 Interactive Elements
- **Click Image to Flip**: Click on the player image to reveal fun facts about each player
- **Stats Expansion**: Click the "+ STATS" button to view detailed season statistics
- **Shop Button**: Interactive shop button for each player (currently logs to console)

### 🎨 Visual Design
- **3D Flip Animation**: Smooth card flip animation when revealing fun facts
- **Responsive Layout**: Grid-based layout that adapts to different screen sizes
- **Modern UI**: Clean, professional design with hover effects and smooth transitions

## How to Use

1. **View Player Cards**: Cards display in a responsive grid layout
2. **Flip for Fun Facts**: Click on any player image to flip the card and see interesting facts
3. **View Statistics**: Click the "+ STATS" button to see detailed player statistics
4. **Return to Player**: Use the "← Back to Player" button to return to the front of the card

## Technical Details

- **React Hooks**: Uses `useState` for managing card flip and stats display states
- **CSS Grid**: Responsive layout using CSS Grid with auto-fit columns
- **CSS Transforms**: 3D flip animation using CSS transforms and transitions
- **Component Architecture**: Modular design with separate components for reusability

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the app

## Project Structure

```
src/
├── components/
│   ├── PlayerCard.js          # Main player card component
│   └── PlayerCard.css         # Card-specific styles
├── data/
│   └── players.js             # Player data and statistics
├── App.js                     # Main app component
├── App.css                    # App-level styles
└── index.css                  # Global styles
```

## Customization

### Adding New Players
Edit `src/data/players.js` to add new players with their:
- Basic information (name, position, number)
- Statistics (PPG, RPG, APG, etc.)
- Fun facts
- Theme color
- Two-way contract status

### Modifying Styles
- Card appearance: `src/components/PlayerCard.css`
- Layout and grid: `src/App.css`
- Global styles: `src/index.css`

## Technologies Used

- React 18
- CSS3 (Grid, Flexbox, Transforms, Animations)
- Modern JavaScript (ES6+)
- Responsive Design Principles
