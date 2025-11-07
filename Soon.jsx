// pages/index.jsx
"use client";
import { useEffect, useState } from "react";

export default function Soon() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const word = "Comming Soon";

  useEffect(() => {
    const interval = setInterval(() => {
      if (forward) {
        if (index < word.length) {
          setText(word.slice(0, index + 1));
          setIndex(index + 1);
        } else {
          setForward(false);
        }
      } else {
        if (index > 0) {
          setText(word.slice(0, index - 1));
          setIndex(index - 1);
        } else {
          setForward(true);
        }
      }
    }, 200);
    return () => clearInterval(interval);
  }, [index, forward]);

  return (
      <div className="z-50">
        <h1 className="flex items-center justify-center min-h-screen text-red-500">{text}</h1>

        <style jsx>{`
          body, html, #__next {
            height: 100%;
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: Arial, sans-serif;
          }

          main {
            text-align: center;
          }

          h1 {
            font-weight: bold;
            font-size: 1rem;
            letter-spacing: 1px;
            white-space: pre;
          }
        `}</style>
      </div>
  );
}
