import { useState } from "react";

export default function Bai04() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const handleClick = () => {
    setIsVisible((prev) => !prev);
  };
  return (
    <>
      <button onClick={handleClick}>{isVisible ? "An" : "Hien"}</button>

      <h1>{isVisible ? "Tieu de van ban" : ""}</h1>
    </>
  );
}