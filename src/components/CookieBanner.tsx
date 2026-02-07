"use client";

import { useState } from "react";
import { Cookie, X } from "lucide-react";

const REJECTION_STAGES = [
  {
    text: "You rejected cookies?! Bold move. The Goblin Merchants have been notified. Your data is being sold anyway.",
    button: "Still No",
  },
  {
    text: "You rejected AGAIN? The Innkeeper is crying. He baked those cookies fresh this morning. You monster.",
    button: "I Said No",
  },
  {
    text: "OK at this point you're just being difficult. The Data Privacy Dragon has been summoned. He's on his way.",
    button: "NO MEANS NO",
  },
  {
    text: "Fine. We respect your choice. (We don't.) Your browsing experience will now be powered by spite and sadness.",
    button: "...",
  },
  {
    text: "The Goblin Merchants have filed a complaint. You are now banned from 47 realms. Also the Innkeeper quit. Are you happy?",
    button: "I WILL NEVER ACCEPT",
  },
];

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);
  const [rejectCount, setRejectCount] = useState(0);

  if (!visible) return null;

  const isRejected = rejectCount > 0;
  const stageIndex = Math.min(rejectCount - 1, REJECTION_STAGES.length - 1);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] border-t-2 border-gold-700/40 bg-wc-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-4 py-4 sm:flex-row">
        <Cookie className={`h-6 w-6 shrink-0 ${isRejected ? "text-health" : "text-gold-400"}`} />
        <div className="flex-1 text-center sm:text-left">
          {!isRejected ? (
            <>
              <p className="text-sm text-wc-text/80">
                <span className="font-semibold text-gold-300">This realm uses enchanted cookies.</span>
                {" "}By continuing to quest here, you agree to let us track your every move,
                sell your data to the Goblin Merchants, and send you InScrolls you didn&apos;t ask for.
              </p>
              <p className="mt-1 text-[10px] text-wc-text-dim/50 italic">
                We also use cookies in the traditional sense. The Innkeeper bakes them fresh daily.
              </p>
            </>
          ) : (
            <p className="text-sm text-wc-text/80">
              <span className="font-semibold text-health">{REJECTION_STAGES[stageIndex].text}</span>
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVisible(false)}
            className="wc-btn wc-btn-primary px-4 py-1.5 text-xs"
          >
            Accept All Cookies
          </button>
          {rejectCount <= REJECTION_STAGES.length ? (
            <button
              onClick={() => setRejectCount((c) => c + 1)}
              className="wc-btn px-4 py-1.5 text-xs"
            >
              {isRejected ? REJECTION_STAGES[stageIndex].button : "Reject"}
            </button>
          ) : (
            <button
              onClick={() => setVisible(false)}
              className="wc-btn px-4 py-1.5 text-xs"
            >
              Fine. Leave.
            </button>
          )}
          {rejectCount >= 3 && (
            <button onClick={() => setVisible(false)} className="text-wc-text-dim hover:text-gold-300">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
