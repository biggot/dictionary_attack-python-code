import type { ReactNode } from "react";

interface StampProps {
  children: ReactNode;
  tone?: "red" | "navy" | "black";
  rotation?: number;
  className?: string;
}

export function Stamp({
  children,
  tone = "red",
  rotation = -7,
  className = "",
}: StampProps) {
  const color =
    tone === "red" ? "#7a2828" : tone === "navy" ? "#1a2b4a" : "#1a1a1a";
  return (
    <div
      style={{
        transform: `rotate(${rotation}deg)`,
        color,
        borderColor: color,
      }}
      className={
        "inline-block border-[2.5px] px-3 py-1 font-mono text-[0.78rem] font-semibold tracking-[0.22em] " +
        className
      }
    >
      {children}
    </div>
  );
}

export function ClassificationBar({
  text = "MOST SECRET — UK EYES ONLY",
}: {
  text?: string;
}) {
  return (
    <div className="border-y-2 border-oxblood">
      <div className="classification-bar py-1 text-center text-oxblood">
        {text}
      </div>
    </div>
  );
}
