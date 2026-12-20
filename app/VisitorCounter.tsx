"use client";

import { useEffect, useState } from "react";

export default function VisitorCounter() {
  const [count, setCount] = useState("Loading...");

  useEffect(() => {
    const getCount = async () => {
      try {
        const response = await fetch(
          "https://shreekar2001.goatcounter.com/counter/TOTAL.json"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch visitor count");
        }

        const data = await response.json();
        setCount(data.count ?? "Unavailable");
      } catch {
        setCount("Unavailable");
      }
    };

    getCount();
  }, []);

  return (
    <div className="visitor-counter-text">
      <strong>Visits</strong>
      <div id="visitor-count">{count}</div>
      <small className="visitor-note">
        Thank you for visiting!
      </small>
      <small className="visitor-note">
        Count may take up to 4 hours to update.
      </small>
    </div>
  );
}