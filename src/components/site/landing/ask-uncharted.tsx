"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { answer } from "./knowledge";

export function AskUncharted() {
  const [input, setInput] = useState("");
  const [shown, setShown] = useState("");

  return (
    <div className="mt-8">
      <form
        className="grid gap-2 rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const q = input.trim();
          if (q) setShown(answer(q));
        }}
      >
        <label htmlFor="ask-uncharted" className="text-sm font-bold">
          Search product FAQs
        </label>
        <p id="ask-uncharted-help" className="text-xs">Enter a question to look up a preset answer about Uncharted.</p>
        <div className="flex items-start gap-2">
          <Input
            id="ask-uncharted"
            aria-describedby="ask-uncharted-help"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={300}
            autoComplete="off"
          />
          <Button type="submit" disabled={!input.trim()}>Search</Button>
        </div>
      </form>

      <div role="status">
        {shown && <p className="mt-4 max-w-prose rounded-base border-2 border-border bg-sand-deep p-4 text-base">{shown}</p>}
      </div>
    </div>
  );
}
