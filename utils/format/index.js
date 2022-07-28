export const formatDate = (date) => {
  const dateSplit = date.split("-");
  const day = dateSplit[2];
  const month = dateSplit[1];
  const year = dateSplit[0];
  const monthName = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  return `${day} ${monthName[month - 1]} ${year}`;
};

export const formatTime = (time) => {
  const [hour, minute, second] = time.split(":");
  return `${hour}:${minute}`;
};