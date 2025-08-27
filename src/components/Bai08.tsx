import React, { useState } from "react";

export default function Bai08() {
  const [list, setList] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (e.target.checked) {
      setList((prev) => [...prev, inputValue]);
    } else {
      setList((prev) => prev.filter((el) => !el.includes(inputValue)));
    }
  };
  return (
    <>
      <div>So thich: [{list.map((el) => `"${el}", `)}]</div>
      <div>
        <input type="checkbox" value={"di choi"} onChange={handleChange} />
        <label>di choi</label>
        <br />
        <input type="checkbox" value={"code"} onChange={handleChange} />
        <label>code</label>
        <br />
        <input type="checkbox" value={"boi loi"} onChange={handleChange} />
        <label>boi loi</label>
        <br />
        <input type="checkbox" value={"nhay day"} onChange={handleChange} />
        <label>nhay day</label>
      </div>
    </>
  );
}