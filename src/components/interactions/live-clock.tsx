"use client";

import { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState("--:--:--");
  const [date, setDate] = useState("LOADING DATE");

  useEffect(() => {
    const timeFormatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const dateFormatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const updateClock = () => {
      const now = new Date();
      setTime(timeFormatter.format(now));
      setDate(dateFormatter.format(now).toUpperCase());
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-1">
      <span
        className="font-mono text-sm tabular-nums tracking-[0.08em] text-foreground"
        aria-label={`Hyderabad local time ${time} IST`}
      >
        {time} <span className="text-muted">IST</span>
      </span>

      <span className="font-mono text-[9px] tracking-[0.12em] text-muted">
        {date}
      </span>
    </div>
  );
}
