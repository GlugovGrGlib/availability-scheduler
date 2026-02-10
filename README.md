# Weekly Availability Slots Transformer

Transform markdown schedule format into a beautiful HTML calendar view showing available time slots for the current week.

## Features

- Automatically filters slots to show only the workweek (Monday-Friday)
- Parses markdown format: `YYYY-MM-DD: HH:MM - HH:MM`
- Professional calendar view with Tailwind CSS
- Clean, corporate color palette (navy, teal, slate tones)
- Centered 5-column layout with equal-sized cards
- Fully static - schedule data embedded in HTML
- Works when opened directly in browser (no web server needed)
- Subtle hover effects and smooth transitions

## Usage

### 1. Edit your schedule

Open `index.html` in a text editor and update the `scheduleData` variable (around line 58):

```javascript
const scheduleData = `# Available Slots

2026-02-10: 09:00 - 10:30
2026-02-10: 14:00 - 16:00
2026-02-11: 10:00 - 12:00
2026-02-12: 09:00 - 11:00
`;
```

### 2. Open the HTML file

Simply open `index.html` in a web browser. The page will automatically:
- Load the embedded schedule data
- Display only slots from the current work week (Monday-Friday)
- Center the weekday cards with equal sizing

### 3. Use as a module

The transformer can also be used programmatically:

```javascript
const markdown = `
2026-02-10: 09:00 - 10:30
2026-02-11: 10:00 - 12:00
`;

const html = transformMarkdownToHTML(markdown);
document.getElementById('calendar').innerHTML = html;
```

## File Structure

- `index.html` - Main HTML page with embedded schedule data and calendar view
- `transformer.js` - JavaScript module for parsing and transforming markdown to HTML
- `schedule.md` - Example schedule file (for reference only, not used by the app)
- `README.md` - This file

**Note:** Only `index.html` and `transformer.js` are required. The schedule data is embedded directly in `index.html`.

## Markdown Format

Each availability slot should be on a new line:
```
YYYY-MM-DD: HH:MM - HH:MM
```

Example:
```
2026-02-10: 09:00 - 10:30
2026-02-10: 14:00 - 16:00
2026-02-11: 10:00 - 12:00
```

Lines starting with `#` are treated as comments/headers and ignored.

## Current Week Logic

The transformer automatically:
1. Determines the current week (Monday to Sunday)
2. Filters out any slots not in the current week
3. Only displays workweek days (Monday to Friday)
4. Groups slots by day with equal-sized, centered cards
5. Displays them in a clean, professional calendar format

## Browser Compatibility

Works in all modern browsers (Chrome, Firefox, Safari, Edge).
