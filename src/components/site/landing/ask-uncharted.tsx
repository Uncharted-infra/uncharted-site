"use client";

import { useState } from "react";
import { Alert, Button, Card, CardContent, Field } from "@/components/shared-kit/controls";
import { answer, type FaqItem } from "./knowledge";

export function AskUncharted({ presets }: { presets: readonly FaqItem[] }) {
  const [input, setInput] = useState("");
  const [shown, setShown] = useState("");

  return (
    <Card className="mt-8">
      <CardContent className="uc-stack">
        <form
          className="uc-stack"
          onSubmit={(e) => {
            e.preventDefault();
            const q = input.trim();
            if (q) setShown(answer(q, presets));
          }}
        >
          <Field
            label="Search product FAQs"
            help="Enter a question to look up a preset answer about Uncharted."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={300}
            autoComplete="off"
          />
          <Button size="lg" className="w-fit" type="submit" disabled={!input.trim()}>Search</Button>
        </form>
        <div role="status">
          {shown && <Alert title="FAQ answer" tone="neutral">{shown}</Alert>}
        </div>
      </CardContent>
    </Card>
  );
}
