import { useState } from "react";

export default function Bai03() {
  const [isRed, setIsred] = useState<boolean>(false);

  const handleClick = () => {
    setIsred((prev) => !prev);
  };
  return (
    <>
      {isRed ? (
        <h1 style={{ color: "red" }}>Tieu de van ban</h1>
      ) : (
        <h1>Tieu de van ban</h1>
      )}

      <button onClick={handleClick}>Thay doi mau</button>
    </>
  );
}