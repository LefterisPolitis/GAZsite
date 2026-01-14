"use client";

import { useEffect, useRef } from "react";

type AdProps = {
  slotId: string; 
  format?: "auto" | "fluid" | "rectangle";
};

export default function AdUnit({ slotId, format = "auto" }: AdProps) {
  const adRef = useRef<boolean>(false);

  useEffect(() => {
    if (adRef.current) return;
    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      adRef.current = true;
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, []);

  if (process.env.NODE_ENV !== "production") {
    return (
      <div className="my-8 w-full h-32 bg-zinc-800/50 border border-zinc-700 border-dashed flex items-center justify-center text-zinc-500 text-sm rounded-xl">
        [AdSense Space: {slotId}]
      </div>
    );
  }

  return (
    <div className="my-8 overflow-hidden flex justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: "block", minWidth: "300px" }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" 
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}