"use client";

import { useState } from "react";

const ExpandableText = ({ text }: { text: string }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <p className={expanded ? "" : "line-clamp-4"}>{text}</p>
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="text-btn-text hover:text-light-blue font-semibold text-sm mt-1 underline underline-offset-2 cursor-pointer"
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
};

export default ExpandableText;
