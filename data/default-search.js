const defaultSearch = {
  lokasi: { value: "", label: "Semua" },
  tanggal: new Date().toISOString().split("T")[0],
};
export default defaultSearch;
