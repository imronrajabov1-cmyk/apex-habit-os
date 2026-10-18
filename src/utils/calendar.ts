import type { Habit } from '../types/habit';

/**
 * Builds a direct 1-click Google Calendar URL to create a recurring daily event for a habit
 */
export function generateGoogleCalendarUrl(habit: Habit): string {
  const baseUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
  const title = encodeURIComponent(`⚡ [Habit] ${habit.name}`);
  const details = encodeURIComponent(
    `Superhuman Habit Tracker\n\n🎯 Habit: ${habit.name}\n💡 Micro-step starter: ${habit.microStep || 'Start with 2 minutes'}\n📝 Notes: ${habit.description || ''}\n\nBuilt for Superhuman Focus.`
  );

  // Time calculation
  const [hoursStr, minutesStr] = (habit.scheduledTime || '09:00').split(':');
  const hours = parseInt(hoursStr, 10) || 9;
  const minutes = parseInt(minutesStr, 10) || 0;
  const durationMinutes = habit.targetMinutes || 20;

  // Format as YYYYMMDDTHHMMSS
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);
  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);

  const formatGoogleDate = (d: Date) => {
    return d.toISOString().replace(/-|:|\.\d+/g, '');
  };

  const datesParam = `${formatGoogleDate(start)}/${formatGoogleDate(end)}`;
  const recurParam = encodeURIComponent('RRULE:FREQ=DAILY');

  return `${baseUrl}&text=${title}&details=${details}&dates=${datesParam}&recur=${recurParam}`;
}

/**
 * Formats date into iCal UTC format (e.g. 20261018T073000Z)
 */
function formatIcsDateTime(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

/**
 * Generates standard RFC 5545 iCalendar (.ics) string for all habits
 * Compatible with Google Calendar, Apple Calendar (iOS/Mac), and Outlook
 */
export function generateIcsCalendar(habits: Habit[]): string {
  const now = new Date();
  const dtStamp = formatIcsDateTime(now);

  const events = habits.map((habit) => {
    const [hoursStr, minutesStr] = (habit.scheduledTime || '09:00').split(':');
    const hours = parseInt(hoursStr, 10) || 9;
    const minutes = parseInt(minutesStr, 10) || 0;
    const durationMins = habit.targetMinutes || 25;

    // Local time anchor
    const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);
    const endDate = new Date(startDate.getTime() + durationMins * 60 * 1000);

    const dtStart = formatIcsDateTime(startDate);
    const dtEnd = formatIcsDateTime(endDate);
    const uid = `${habit.id}-${startDate.getTime()}@superhuman.habit`;

    const summary = `⚡ ${habit.name}`;
    const description = `Micro-step: ${habit.microStep || '2-minute rule'} | Superhuman Mode`;

    return [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      'RRULE:FREQ=DAILY',
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'TRIGGER:-PT10M',
      'DESCRIPTION:Reminder: Habit execution time',
      'ACTION:DISPLAY',
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n');
  });

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ApexHabit//Superhuman Habit Tracker v1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Superhuman Habits Schedule',
    'X-WR-TIMEZONE:UTC',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
}

/**
 * Triggers a download of the .ics calendar file
 */
export function downloadIcsFile(habits: Habit[]): void {
  const icsData = generateIcsCalendar(habits);
  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'superhuman-habits-schedule.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
