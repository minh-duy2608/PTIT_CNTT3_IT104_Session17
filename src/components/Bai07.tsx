import React, { useState } from "react";

export default function Bai07() {
  const [value, setValue] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setValue(e.target.value);
  };
  return (
    <>
      <div>Thanh pho: {value}</div>
      <select name="city" id="city" onChange={handleChange}>
        <option value="">--- Chon thanh pho ---</option>
        <option value="Tokyo">Tokyo</option>
        <option value="Osaka">Osaka</option>
        <option value="Hokkaido">Hokkaido</option>
      </select>
    </>
  );
}