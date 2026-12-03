"use client";

import { useId, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/shared-kit/controls";
import { MotionBoundary } from "@/components/shared-kit/motion";

export type PeepKind = "ice-cream" | "doughnut" | "bakery" | "instagram";

/** Original Uncharted linework, not traced or imported illustration assets. */
export function PeepScene({ kind = "ice-cream", idle = true }: { kind?: PeepKind; idle?: boolean }) {
  const titleId = useId();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const labels = { "ice-cream": "An ice cream shop owner holding a cone", doughnut: "A doughnut maker with a fresh batch", bakery: "A baker holding a loaf", instagram: "A home seller checking pickup orders on a phone" };
  const animated = idle && !paused && reduced === false;
  return <MotionBoundary><div className="grid gap-2">
    <svg viewBox="0 0 320 320" role="img" aria-labelledby={titleId} className="mx-auto w-full max-w-80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <title id={titleId}>{labels[kind]}</title>
      <path d="M24 287 Q156 278 298 288" />
      <m.g initial={false} animate={animated ? { y: [0, -3, 0], rotate: [0, 1, 0] } : { y: 0, rotate: 0 }} transition={{ duration: animated ? 3.5 : 0, repeat: animated ? Infinity : 0, ease: "easeInOut" }} style={{ transformOrigin: "160px 280px" }}>
        <path d="M111 157 Q78 170 72 222 L98 233 L117 201 L111 281 L225 281 L215 199 L243 221 L261 199 L224 160 L198 153" fill={kind === "instagram" || kind === "doughnut" ? "var(--main)" : "var(--blue)"} />
        <path d="M140 137 L138 164 Q160 184 183 162 L181 137" fill="var(--background)" />
        <path d="M126 86 Q121 49 158 46 Q196 42 198 86 L193 116 Q189 147 163 151 Q138 146 130 122 L123 109 Q113 92 126 95 Z" fill="var(--background)" />
        {kind === "bakery" ? <path d="M124 87 L121 64 Q101 53 115 36 Q112 17 133 22 Q145 2 164 20 Q187 7 196 29 Q219 35 206 56 L198 85 Z" fill="white" /> : kind === "doughnut" ? <path d="M122 89 Q100 74 119 55 Q121 30 144 41 Q164 21 180 42 Q211 35 207 64 L196 93 L180 65 Q161 90 135 76 L131 101 Z" fill="currentColor" /> : <path d="M122 91 Q107 61 130 45 Q158 22 188 42 Q211 52 199 89 L183 70 Q154 88 132 76 L132 102 Z" fill="currentColor" />}
        <path d="M145 103 L147 103 M175 100 L177 100 M163 106 L159 119 L166 119 M149 131 Q162 139 176 126" />
        <path d="M122 174 L140 191 L185 188 L204 169 L212 274 L116 274 Z" fill="white" />
        <path d="M143 224 L183 224 L181 249 Q162 259 144 248 Z" fill="var(--background)" />
        <path d="M77 222 Q62 218 61 232 Q64 248 82 245 L99 234 M244 206 L245 192 Q250 181 258 189 L268 202 L260 218 L249 220" fill="var(--background)" />
        {kind === "ice-cream" && <g><path d="M248 185 L233 147 L269 147 Z" fill="var(--background)" /><path d="M233 146 Q219 133 232 124 Q228 105 246 107 Q265 99 267 119 Q282 130 269 146 Z" fill="var(--main)" /><path d="M241 153 L256 165 M259 150 L245 168" /></g>}
        {kind === "doughnut" && <g><ellipse cx="252" cy="159" rx="28" ry="25" fill="var(--main)" /><ellipse cx="252" cy="159" rx="9" ry="8" fill="var(--background)" /><path d="M235 151 L239 149 M260 142 L263 146 M268 162 L271 164 M243 175 L246 172" /></g>}
        {kind === "bakery" && <g><path d="M224 177 Q210 139 236 130 Q268 119 281 149 L284 172 Z" fill="var(--background)" /><path d="M233 139 L240 156 M249 134 L256 152 M265 141 L270 153" /></g>}
        {kind === "instagram" && <g transform="rotate(12 255 158)"><rect x="235" y="121" width="41" height="66" rx="5" fill="var(--background)" /><path d="M247 129 L262 129 M243 141 L269 141 M243 150 L260 150 M243 162 L267 162 M251 178 L259 178" /></g>}
      </m.g>
    </svg>
    {idle && <Button variant="neutral" className="justify-self-center motion-reduce:hidden" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "Resume" : "Pause"} illustration</Button>}
  </div></MotionBoundary>;
}
