"use client";
import { RiAddLine, RiSubtractLine } from "@remixicon/react";
import { useState } from "react";

const FaqCard = ({ title, text }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => setIsOpen((prev) => !prev);

  return (
    <div className="py-6">
      {/* trigger */}
      <div className="flex items-center gap-3">
        <button
          className="bg-primary-200 text-primary-800 hover:bg-primary-300 flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors"
          onClick={handleClick}
        >
          {isOpen ? <RiSubtractLine /> : <RiAddLine />}
        </button>
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      {/* text */}
      <div
        className={`overflow-y-hidden transition-all ${isOpen ? "max-h-60 overflow-y-auto " : "max-h-0"}`}
      >
        <p className="p-5">{text}</p>
      </div>
    </div>
  );
};

export default FaqCard;
