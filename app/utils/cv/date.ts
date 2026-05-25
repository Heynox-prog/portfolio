export function calculateDuration(from: string, to?: string) {
  const start = new Date(from);
  const end = to ? new Date(to) : new Date();

  const diffTime = end.getTime() - start.getTime();
  const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  if (totalDays < 30) {
    return `${totalDays} jour${totalDays > 1 ? "s" : ""}`;
  }

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years > 0 && remainingMonths > 0) {
    return `${years} an${years > 1 ? "s" : ""} et ${remainingMonths} mois`;
  }

  if (years > 0) {
    return `${years} an${years > 1 ? "s" : ""}`;
  }

  return `${remainingMonths} mois`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = [
    "Jan", "Fév", "Mar", "Avr", "Mai", "Juin",
    "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"
  ];
  
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}