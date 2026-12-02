import React from "react";

export default function Title({
  word,
  word2,
}: {
  word: string;
  word2: string;
}) {
  return (
    <div>
      <h2 className="relative flex items-center text-[28px] font-bold text-[#1B2A38] tracking-tight before:content-[''] before:block before:shrink-0 before:w-[5px] before:h-[28px] before:mr-3 before:rounded-full before:bg-gradient-to-b before:from-[#00B871] before:to-[#007A4D]">
        {word} <span className="text-[#009E60] ml-1.5">{word2}</span>
      </h2>
    </div>
  );
}
