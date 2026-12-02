type Scene = "shop" | "baker" | "pickup";

function Owner({ baker = false }: { baker?: boolean }) {
  return (
    <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M129 158 Q106 168 100 208 L88 252 L116 259 L136 209 L132 291 L218 291 L211 206 L231 239 L252 226 L222 172 Q207 159 193 158" fill="var(--blue)" />
      <path d="M148 153 L147 170 Q167 191 186 169 L184 149" fill="var(--background)" />
      <path d="M139 98 Q135 72 160 67 Q194 59 197 96 L193 130 Q190 156 168 159 Q144 152 142 133 L135 122 Q128 109 139 108" fill="var(--background)" />
      {baker ? <>
        <path d="M137 96 Q124 82 133 72 Q117 52 135 44 Q145 21 165 39 Q186 22 197 43 Q219 43 211 64 Q211 80 196 85 L195 98 Z" fill="white" />
        <path d="M137 80 L198 76 M148 54 L151 72 M181 48 L180 69" fill="none" />
      </> : <path d="M138 108 Q127 89 137 75 Q144 56 162 65 Q173 49 190 64 Q211 70 199 102 L189 94 L182 81 Q161 103 144 95 L144 112 Z" fill="currentColor" />}
      <path d="M155 113 L157 113 M180 109 L182 109 M169 115 L166 127 L173 127 M159 138 Q169 143 179 135" fill="none" />
      <path d="M135 177 L151 199 L185 197 L202 175 L209 282 L128 282 Z" fill="white" />
      <path d="M149 229 Q165 237 185 228 L185 253 Q167 264 148 253 Z" fill="var(--main)" />
      <path d="M98 243 Q87 242 83 252 Q81 265 94 269 L111 264 L113 254 M242 226 L251 215 Q260 210 265 219 L263 229 L254 238 L247 238" fill="var(--background)" />
    </g>
  );
}

function Customer({ x, flip = false }: { x: number; flip?: boolean }) {
  return <g transform={`translate(${x} 55) ${flip ? "translate(100 0) scale(-1 1)" : ""}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M29 133 Q3 144 8 193 L16 248 L83 248 L87 179 L106 163 L95 145 L79 153 Q76 137 63 133" fill="var(--main)" />
    <path d="M36 119 L36 142 Q50 154 63 137 L60 118" fill="var(--background)" />
    <path d="M25 77 Q28 53 51 57 Q76 54 76 78 L73 105 Q67 129 51 130 Q32 125 28 105 Z" fill="var(--background)" />
    <path d="M25 93 Q9 74 24 60 Q22 43 42 42 Q57 27 69 47 Q90 49 82 69 L75 80 L62 67 Q49 84 27 80" fill="currentColor" />
    <path d="M43 91 L44 91 M63 88 L64 88 M57 93 L55 103 L60 103 M47 113 Q55 117 63 109" fill="none" />
    <path d="M18 249 L18 292 L43 292 L48 258 L57 292 L82 292 L83 249" fill="white" />
    <path d="M17 292 L8 303 L44 303 L43 292 M57 292 L57 303 L93 303 L81 292" fill="currentColor" />
    <path d="M87 157 L94 144 Q96 135 103 138 L112 149 Q115 157 106 164 L99 168" fill="var(--background)" />
  </g>;
}

/** Original line drawings made for Uncharted; not Open Peeps assets. */
export function ShopIllustration({ scene = "shop", className }: { scene?: Scene; className?: string }) {
  return (
    <svg viewBox="0 0 560 380" fill="none" aria-hidden="true" focusable="false" className={className}>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {scene === "shop" && <>
          <path d="M45 303 L45 82 L324 82 L324 303" fill="white" />
          <path d="M29 82 L52 32 L316 32 L340 82 L340 99 Q325 118 306 99 Q289 118 270 99 Q252 118 234 99 Q215 118 197 99 Q179 118 161 99 Q143 118 125 99 Q107 118 89 99 Q71 118 53 99 Q36 115 29 99 Z" fill="var(--main)" />
          <path d="M82 33 L68 82 L68 106 M133 33 L126 82 L126 107 M185 33 L185 109 M237 33 L245 82 L245 108 M288 33 L305 82 L305 104" />
          <path d="M67 132 L301 132 L301 300 L68 300 Z" fill="var(--background)" />
        </>}
        {scene === "baker" && <>
          <path d="M53 35 L307 35 L307 171 L53 171 Z" fill="white" />
          <path d="M72 60 L132 60 M72 78 L115 78 M238 60 L284 60 M243 78 L281 78 M75 151 Q76 108 103 111 Q133 112 132 151 M236 150 L238 116 L279 116 L282 150 Z" />
          <path d="M96 113 L96 99 M113 113 L113 98 M246 113 L249 97 M265 113 L268 97" />
        </>}
        <g data-scene-person="owner"><Owner baker={scene === "baker"} /></g>
        <path d="M49 268 L319 268 L319 319 L49 319 Z" fill="white" />
        <path d="M47 268 L47 254 L322 254 L322 268 Z" fill="var(--blue)" />
        <path d="M62 320 L62 352 M305 320 L305 352" />
        {scene === "baker" ? <>
          <path d="M227 242 L294 242 L299 254 L222 254 Z M238 238 Q224 224 237 219 Q229 205 242 203 Q251 191 260 204 Q276 199 278 213 Q294 214 286 228 Q295 238 278 242" fill="var(--background)" />
          <path d="M247 218 L250 220 M266 225 L268 227 M274 212 L275 215" />
        </> : <>
          <path d="M250 240 L244 216 L271 216 L264 240 Z" fill="var(--background)" />
          <path d="M241 215 Q235 205 246 200 Q241 189 253 185 Q266 182 269 195 Q282 201 273 215 Z" fill="var(--main)" />
        </>}
        <path d="M93 283 Q119 290 137 283 M197 284 L277 284" />
        <g data-scene-person="customer"><Customer x={336} /></g>
        {scene !== "baker" && <g data-scene-person="queue"><Customer x={444} flip /></g>}
        {scene === "baker" && <g transform="rotate(9 481 158)">
          <rect x="447" y="89" width="66" height="128" rx="8" fill="white" />
          <path d="M466 99 L493 99 M459 133 L502 133 M459 145 L494 145 M459 162 L501 162 M459 193 L501 193" />
          <path d="M460 172 L501 172 L501 187 L460 187 Z" fill="var(--main)" />
        </g>}
        <path d="M20 358 Q174 351 331 358 Q448 364 543 356" />
        <path d="M366 40 L359 23 M381 42 L389 24 M391 55 L410 51" />
      </g>
    </svg>
  );
}
