import React, { useState } from "react";

export default function Bai05() {
  const [value, setValue] = useState<string>("");

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <>
      <input type="text" onChange={handleChangeInput} />
      <h1>{value}</h1>
    </>
  );
}