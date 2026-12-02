"use client";

import { Check, CornerDownRight, FileText } from "lucide-react";
import { LazyMotion, MotionConfig, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { Card, CardContent, CardHeader, Separator, StatusBadge, Tabs } from "@/components/shared-kit/controls";
import { getMarketingExamples, type MarketingAnswer } from "@/lib/data/marketing";

const loadFeatures = () => import("@/components/shared-kit/motion-features").then(module => module.default);

function Answer({ response }: { response: MarketingAnswer }) {
  const chart = response.analysis.chart;
  return <div className="grid gap-6">
    <div className="flex items-start gap-3">
      <CornerDownRight aria-hidden="true" className="mt-1 size-5 shrink-0" />
      <p className="font-bold">{response.question}</p>
    </div>
    <Separator />
    <div>
      <p className="uc-eyebrow mb-3">Uncharted / sample answer</p>
      <p>{response.answer}</p>
    </div>
    {chart ? <figure aria-label={`${chart.title}, in ${chart.yLabel.toLowerCase()}`} className="grid gap-4">
      <figcaption className="uc-eyebrow">{chart.title} · {chart.yLabel}</figcaption>
      {chart.points.map(point => <div key={point.label}>
        <div className="mb-2 flex justify-between gap-4 text-sm"><span>{point.label}</span><span className="uc-mono">{point.value}</span></div>
        <div aria-hidden="true" className="h-5 border-2 border-black bg-background"><div className="h-full border-r-2 border-black bg-blue" style={{ width: `${point.value / Math.max(...chart.points.map(p => p.value)) * 100}%` }} /></div>
      </div>)}
    </figure> : <div className="flex items-start gap-3 border-l-2 border-black pl-4"><FileText aria-hidden="true" className="mt-1 size-5 shrink-0" /><p className="text-sm">A useful starting point, not a made-up forecast. No unit estimate when there isn’t enough history.</p></div>}
    <div className="grid gap-3">
      <StatusBadge tone="muted">{response.analysis.confidence === "low" ? "Low" : "Medium"} confidence</StatusBadge>
      <p className="text-sm">{response.analysis.basis}</p>
      <details className="text-sm">
        <summary className="min-h-11 cursor-pointer content-center font-bold underline">See the sample inputs</summary>
        <ul className="grid gap-3 py-3">
          {response.analysis.dataUsed.map(source => <li key={source.source}><strong>{source.source}</strong><ul className="mt-2 grid gap-1">{source.rows.map((row, index) => <li key={index}>{Object.entries(row).map(([key, value]) => `${key}: ${value}`).join(" · ")}</li>)}</ul></li>)}
        </ul>
      </details>
    </div>
  </div>;
}

export function AgentPreview() {
  const examples = getMarketingExamples();
  const [selected, setSelected] = useState("scoops");
  const reduced = useReducedMotion();
  return <section id="agent" aria-labelledby="agent-heading" className="grid scroll-mt-24 items-start gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20 lg:py-24">
    <div className="grid justify-items-start gap-6 lg:sticky lg:top-28">
      <p className="uc-eyebrow">Meet your extra pair of hands</p>
      <h2 id="agent-heading">Ask a shop question.<br />Get a straight answer.</h2>
      <p className="max-w-md">What should you make next? What’s selling? Uncharted’s shop assistant turns your menu and order history into a plan you can actually use.</p>
      <ul className="grid gap-4">{["Your shop’s numbers, not everyone else’s.", "The evidence, right beside the answer.", "Not enough history? It says so."].map(line => <li key={line} className="flex items-start gap-3"><Check aria-hidden="true" className="mt-1 size-5 shrink-0" />{line}</li>)}</ul>
      <p className="max-w-md text-sm">Explore two prepared examples. This is a product preview, not a live chat; nothing is sent or changed.</p>
    </div>
    <MotionConfig reducedMotion="user"><LazyMotion features={loadFeatures} strict>
      <m.div whileHover={reduced === false ? { y: -3 } : undefined} transition={{ duration: 0.12, ease: "easeOut" }} className="min-w-0">
        <Card>
          <CardHeader><div className="uc-between"><p className="uc-eyebrow">The shop notebook</p><StatusBadge tone="info">Sample data</StatusBadge></div></CardHeader>
          <CardContent className="grid gap-5">
            <Tabs value={selected} onValueChange={setSelected} label="Choose a sample business" tabs={examples.map(example => ({
              value: example.id, label: example.label,
              content: <div className="grid gap-5"><p className="uc-eyebrow">{example.shop}</p><Answer response={example.response} /></div>,
            }))} />
          </CardContent>
        </Card>
      </m.div>
    </LazyMotion></MotionConfig>
  </section>;
}
