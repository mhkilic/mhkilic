"use client";

import { useState } from "react";

export default function GreetingToggle() {
  const [likes, setLikes] = useState(0);
  const [showNote, setShowNote] = useState(false);

  return (
    <div className="mt-8 rounded-xl border border-teal-200 bg-teal-50/50 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setLikes(likes + 1)}
          className="cursor-pointer rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          Like this portfolio ({likes})
        </button>

        <button
          onClick={() => setShowNote(!showNote)}
          className="cursor-pointer rounded-lg border border-teal-300 bg-white px-4 py-2 text-sm font-medium text-teal-700 transition hover:bg-teal-50"
        >
          {showNote ? "Hide note" : "Show status note"}
        </button>
      </div>

      {showNote && (
        <p className="mt-4 text-sm text-slate-700">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum totam natus amet quo unde nisi dolor consectetur aliquam tempore, fugiat adipisci perferendis, assumenda, impedit eos maxime deserunt libero quas explicabo!{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-teal-700">
            "use client"
          </code>
          !
        </p>
      )}
    </div>
  );
}