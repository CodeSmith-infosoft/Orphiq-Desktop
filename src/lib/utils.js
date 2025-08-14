import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function minutesToHoursMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return [hours, minutes];
}

export function getHours(utcDate) {
  const localDate = new Date(utcDate);

  const localHour = localDate.getHours();
  const localMinutes = localDate.getMinutes();

  return [localHour, localMinutes, localDate.toLocaleDateString()];
}
