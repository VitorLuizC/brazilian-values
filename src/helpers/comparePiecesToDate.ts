import DateTimePieces from '../models/DateTimePieces';

/**
 * Check if pieces of a date form a date that exists in the calendar.
 *
 * It uses UTC because, in the local time zone, some hours don't exist. In
 * Brazil, daylight saving time used to start at 00:00, so "04/11/2018" has no
 * 00:00 and its Date instance starts at 01:00.
 * @param pieces - Pieces of a date (date, month, year, hours, minutes and seconds).
 */
const comparePiecesToDate = (
  pieces: DateTimePieces,
): boolean => {
  const instance = new Date(Date.UTC(
    pieces.year,
    pieces.month,
    pieces.date,
    pieces.hours,
    pieces.minutes,
    pieces.seconds,
  ));

  return (
    instance.getUTCDate() === pieces.date &&
    instance.getUTCMonth() === pieces.month &&
    instance.getUTCFullYear() === pieces.year &&
    instance.getUTCHours() === pieces.hours &&
    instance.getUTCMinutes() === pieces.minutes &&
    instance.getUTCSeconds() === pieces.seconds
  );
};

export default comparePiecesToDate;
