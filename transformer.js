/**
 * Transforms markdown schedule format into structured data
 */

/**
 * Get the start and end dates of the current week (Monday to Sunday)
 */
function getCurrentWeekDates() {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Adjust so Monday is start

  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return { start: monday, end: sunday };
}

/**
 * Parse markdown content into array of slot objects
 * Format: "YYYY-MM-DD: HH:MM - HH:MM"
 */
function parseMarkdownSchedule(markdownText) {
  const lines = markdownText.split('\n');
  const slots = [];

  const slotRegex = /^(\d{4}-\d{2}-\d{2}):\s*(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})$/;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const match = trimmed.match(slotRegex);
    if (match) {
      const [, date, timeFrom, timeTo] = match;
      const slotDate = new Date(date);

      slots.push({
        date: date,
        dateObj: slotDate,
        timeFrom: timeFrom,
        timeTo: timeTo,
        dayName: slotDate.toLocaleDateString('en-US', { weekday: 'long' })
      });
    }
  }

  return slots;
}

/**
 * Filter slots to only include those in the current week
 */
function filterCurrentWeekSlots(slots) {
  const { start, end } = getCurrentWeekDates();

  return slots.filter(slot => {
    return slot.dateObj >= start && slot.dateObj <= end;
  });
}

/**
 * Group slots by date
 */
function groupSlotsByDate(slots) {
  const grouped = {};

  for (const slot of slots) {
    if (!grouped[slot.date]) {
      grouped[slot.date] = {
        date: slot.date,
        dateObj: slot.dateObj,
        dayName: slot.dayName,
        slots: []
      };
    }
    grouped[slot.date].slots.push({
      timeFrom: slot.timeFrom,
      timeTo: slot.timeTo
    });
  }

  return Object.values(grouped).sort((a, b) => a.dateObj - b.dateObj);
}

/**
 * Generate HTML for the availability calendar
 */
function generateHTML(groupedSlots) {
  // Filter to only show Monday-Friday (5 days)
  const workWeekSlots = groupedSlots.filter(day => {
    const dayOfWeek = day.dateObj.getDay();
    return dayOfWeek >= 1 && dayOfWeek <= 5; // 1=Monday, 5=Friday
  });

  if (workWeekSlots.length === 0) {
    return '<p class="bg-white p-8 rounded-lg text-center text-slate-600 text-base shadow-sm border border-slate-200">No available slots this week</p>';
  }

  let html = '<div class="flex justify-center gap-4 max-w-7xl mx-auto">';

  for (const day of workWeekSlots) {
    const formattedDate = day.dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });

    html += `
      <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200 hover:border-teal-500 hover:shadow-md transition-all duration-200 flex flex-col w-64" style="min-height: 250px;">
        <div class="border-b border-slate-200 pb-2 mb-3 text-center flex-shrink-0">
          <h3 class="text-base font-semibold text-slate-900">${day.dayName}</h3>
          <p class="text-slate-500 text-xs mt-0.5">${formattedDate}</p>
        </div>
        <div class="flex flex-col gap-2 flex-1">
    `;

    for (const slot of day.slots) {
      html += `
          <div class="bg-teal-600 hover:bg-teal-700 text-white px-2 py-2 rounded-md text-center font-medium transition-colors duration-150 cursor-pointer">
            <span class="text-xs">${slot.timeFrom} - ${slot.timeTo}</span>
          </div>
      `;
    }

    html += `
        </div>
      </div>
    `;
  }

  html += '</div>';

  return html;
}

/**
 * Main transformer function
 */
function transformMarkdownToHTML(markdownText) {
  const allSlots = parseMarkdownSchedule(markdownText);
  const currentWeekSlots = filterCurrentWeekSlots(allSlots);
  const groupedSlots = groupSlotsByDate(currentWeekSlots);
  return generateHTML(groupedSlots);
}

// Export for use in browser or Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    transformMarkdownToHTML,
    parseMarkdownSchedule,
    filterCurrentWeekSlots,
    groupSlotsByDate,
    getCurrentWeekDates
  };
}
