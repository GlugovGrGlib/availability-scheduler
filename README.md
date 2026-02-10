# Weekly Availability Slots Transformer

Transform markdown schedule format into a beautiful HTML calendar view showing available time slots for the current week.

## Features

- Automatically filters slots to show only the workweek (Monday-Friday)
- Parses markdown format: `YYYY-MM-DD: HH:MM - HH:MM`
- Professional calendar view with Tailwind CSS
- Clean, corporate color palette (navy, teal, slate tones)
- Centered 5-column layout for optimal viewing
- Load custom schedule files or use the example
- Subtle hover effects and smooth transitions

## Usage

### 1. Create your schedule markdown file

Create a file (e.g., `schedule.md`) with your available slots:

```markdown
# Available Slots

2026-02-10: 09:00 - 10:30
2026-02-10: 14:00 - 16:00
2026-02-11: 10:00 - 12:00
2026-02-12: 09:00 - 11:00
```

### 2. Open the HTML file

Simply open `index.html` in a web browser. You can:
- Click "Load Example" to load the default `schedule.md`
- Click "Load Schedule.md" to upload your own markdown file
- The page will automatically show only slots from the current week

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

- `index.html` - Main HTML page with calendar view
- `transformer.js` - JavaScript module for parsing and transforming
- `schedule.md` - Example schedule file
- `README.md` - This file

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
3. Groups slots by day
4. Displays them in a clean calendar format

## Browser Compatibility

Works in all modern browsers (Chrome, Firefox, Safari, Edge).
