import React from "react";

const FilterLimit = ({ setPageSize }) => {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="tampil-limit">Tampil</label>
      <select
        id="tampil-limit"
        defaultValue={"10"}
        className="bg-gray-5 outline-none rounded-lg p-2"
        onChange={(e) => setPageSize(parseInt(e.target.value))}
      >
        <option value="1">1</option>
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="15">15</option>
      </select>
      <label htmlFor="tampil-limit">Baris</label>
    </div>
  );
};

export default FilterLimit;
