import React, { useState } from "react";

export default function Bai06() {
  const [value, setValue] = useState<string>("");

  const handleChang = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
  };
  return (
    <>
      <textarea onChange={handleChang} />
      <div>So ki tu: {value.length}</div>
    </>
  );
}