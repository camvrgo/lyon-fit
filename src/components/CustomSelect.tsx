import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  id?: string;
  position?: "top" | "bottom";
}

export default function CustomSelect({ value, onChange, options, placeholder, id, position = "bottom" }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="relative w-full" ref={dropdownRef} id={id}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 bg-black hover:bg-zinc-900/80 font-sans text-sm text-left text-stone-200 rounded-none border transition-all duration-300 cursor-pointer select-none ${
          isOpen ? "border-yellow-400 shadow-[0_0_15px_rgba(253,199,0,0.15)]" : "border-white/10 hover:border-white/20"
        }`}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder || "Selecione..."}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-stone-400 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-yellow-400" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: position === "top" ? -4 : 4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: position === "top" ? -4 : 4, scale: 0.99 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute left-0 right-0 bg-black border border-white/15 z-50 divide-y divide-white/5 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.95)] rounded-none ${
              position === "top" ? "bottom-full mb-1" : "top-full mt-1"
            }`}
          >
            <div className="max-h-60 overflow-y-auto custom-scrollbar">
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 font-sans text-sm transition-all duration-200 cursor-pointer text-left select-none ${
                      isSelected
                        ? "bg-yellow-400 text-black font-extrabold"
                        : "text-stone-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 stroke-[2.5]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
