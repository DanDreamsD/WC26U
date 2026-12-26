import { useEffect, useRef, useState } from "react";
import logo from "@/assets/iconoceiiseweb.svg";

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [hiding, setHiding] = useState(false);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true);
      setTimeout(() => {
        onDoneRef.current();
      }, 650);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="ceiise-loader" className={hiding ? "loader-hidden" : ""}>
      <img
        src={logo}
        alt="Logo CEIISE"
        className="mb-6 h-20 w-20 object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
      />
      <div className="loader-ring" />
      <div className="loader-text">
        {"CEIISE".split("").map((char, index) => (
          <span key={index}>{char}</span>
        ))}
      </div>
      <p className="loader-sub">Congreso Estudiantil IISE UNSA</p>
    </div>
  );
}
