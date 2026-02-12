import React from "react";

export default function Hearts() {
  return (
    <div className="hearts">
      {[...Array(3)].map((_, i) => (
        <span key={i}>❤️</span>
      ))}
    </div>
  );
}
