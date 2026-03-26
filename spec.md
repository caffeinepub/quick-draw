# Quick Draw

## Current State
New project. Empty backend actor, no frontend pages implemented.

## Requested Changes (Diff)

### Add
- Drawing canvas with mouse/touch support, brush size selector, color palette, eraser tool, clear button
- Countdown timer (60 seconds per round) with circular progress indicator
- Word/prompt system: random word shown at round start, skip option
- Single-player game loop: draw word → timer → reveal/score
- Scoring system: points based on time remaining when round ends
- High score tracking stored in backend
- Game HUD: current word prompt, timer, score display
- Round history panel showing past words and scores
- Bright, playful UI with teal/orange/blue color scheme, rounded cards, doodle aesthetic

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Backend: store high scores (player name, score, timestamp), provide word list, save/retrieve scores
2. Frontend: game state machine (idle → playing → roundEnd → gameOver)
3. Drawing canvas component with undo, clear, brush size, colors, eraser
4. Timer component with countdown and circular progress ring
5. Word prompt display with skip button
6. Scoring: points = timeRemaining * 10, accumulate over rounds
7. End screen with final score and high score entry
8. Leaderboard view showing top scores from backend
