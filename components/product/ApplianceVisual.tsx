import { useId, type ReactNode } from "react";
import type { ApplianceKind, Product } from "@/lib/types";
import { cn } from "@/lib/cn";

/**
 * Векторные «студийные» изображения техники — качественные плейсхолдеры,
 * которые легко заменить реальными фото (см. README → Изображения).
 */

type Finish = Product["finish"];

const palette: Record<Finish, { a: string; b: string; c: string; edge: string; handle: string; dark: boolean }> = {
  steel: { a: "#F4F4F2", b: "#CFCFCC", c: "#E6E6E3", edge: "#A3A4A3", handle: "#8C8D8D", dark: false },
  white: { a: "#FFFFFF", b: "#EEEEEB", c: "#F8F8F6", edge: "#D2D2CE", handle: "#BDBDB9", dark: false },
  black: { a: "#3A3A3A", b: "#141414", c: "#262626", edge: "#050505", handle: "#6B6B6B", dark: true },
  graphite: { a: "#6B6E72", b: "#3C3E42", c: "#55585C", edge: "#2A2B2E", handle: "#9A9DA1", dark: true },
  beige: { a: "#F4ECDF", b: "#D9CCB8", c: "#EADFCD", edge: "#BFAF97", handle: "#A99A82", dark: false },
};

interface Props {
  kind: ApplianceKind;
  finish?: Finish;
  className?: string;
  /** Подсветка экрана/дисплея фирменным красным */
  accent?: boolean;
  shadow?: boolean;
  title?: string;
}

export function ApplianceVisual({ kind, finish = "steel", className, accent = true, shadow = true, title }: Props) {
  const uid = useId().replace(/:/g, "");
  const f = palette[finish];
  const g = (n: string) => `${n}-${uid}`;
  const url = (n: string) => `url(#${g(n)})`;

  const defs = (
    <defs>
      <linearGradient id={g("body")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={f.b} />
        <stop offset="0.18" stopColor={f.a} />
        <stop offset="0.55" stopColor={f.c} />
        <stop offset="0.82" stopColor={f.a} />
        <stop offset="1" stopColor={f.b} />
      </linearGradient>
      <linearGradient id={g("bodyV")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={f.a} />
        <stop offset="1" stopColor={f.b} />
      </linearGradient>
      <linearGradient id={g("sheen")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity={f.dark ? 0.18 : 0.7} />
        <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={g("glass")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3B3F46" />
        <stop offset="0.5" stopColor="#0F1115" />
        <stop offset="1" stopColor="#050506" />
      </linearGradient>
      <radialGradient id={g("drum")} cx="0.45" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#4A5059" />
        <stop offset="0.6" stopColor="#1A1D22" />
        <stop offset="1" stopColor="#08090B" />
      </radialGradient>
      <linearGradient id={g("chrome")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.4" stopColor="#B9BBBD" />
        <stop offset="0.6" stopColor="#E9EAEB" />
        <stop offset="1" stopColor="#8E9093" />
      </linearGradient>
      <linearGradient id={g("screen")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#0B0B0B" />
        <stop offset="0.45" stopColor={accent ? "#3A0306" : "#121826"} />
        <stop offset="0.75" stopColor={accent ? "#ED1017" : "#2B3A5C"} />
        <stop offset="1" stopColor={accent ? "#FF7A3D" : "#6B7FA8"} />
      </linearGradient>
      <radialGradient id={g("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.28" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={g("panel")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={f.dark ? "#1b1b1b" : "#f7f7f5"} />
        <stop offset="1" stopColor={f.dark ? "#0d0d0d" : "#e2e2df"} />
      </linearGradient>
    </defs>
  );

  const Shadow = ({ cx = 200, w = 150, y = 372 }: { cx?: number; w?: number; y?: number }) =>
    shadow ? <ellipse cx={cx} cy={y} rx={w} ry={12} fill={url("shadow")} /> : null;

  const led = accent ? "#ED1017" : "#2ad17b";

  const shapes: Record<ApplianceKind, ReactNode> = {
    fridge: (
      <>
        <Shadow w={90} />
        <rect x="128" y="22" width="144" height="348" rx="10" fill={url("body")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="128" y="22" width="144" height="348" rx="10" fill={url("sheen")} />
        <line x1="130" y1="162" x2="270" y2="162" stroke={f.edge} strokeWidth="2" />
        <rect x="252" y="80" width="6" height="64" rx="3" fill={f.handle} />
        <rect x="252" y="178" width="6" height="96" rx="3" fill={f.handle} />
        <rect x="150" y="60" width="38" height="16" rx="3" fill={f.dark ? "#050505" : "#1d1d1d"} />
        <circle cx="158" cy="68" r="2.4" fill={led} />
        <rect x="164" y="65.5" width="18" height="5" rx="1" fill="#9a9a9a" opacity="0.7" />
        <rect x="128" y="362" width="144" height="8" rx="3" fill={f.edge} opacity="0.5" />
      </>
    ),
    "fridge-sbs": (
      <>
        <Shadow w={130} />
        <rect x="88" y="34" width="224" height="336" rx="10" fill={url("body")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="88" y="34" width="224" height="336" rx="10" fill={url("sheen")} />
        <line x1="200" y1="36" x2="200" y2="366" stroke={f.edge} strokeWidth="2" />
        <rect x="186" y="110" width="6" height="150" rx="3" fill={f.handle} />
        <rect x="208" y="110" width="6" height="150" rx="3" fill={f.handle} />
        <rect x="110" y="104" width="56" height="84" rx="6" fill={url("glass")} />
        <rect x="128" y="112" width="20" height="10" rx="2" fill="#1e1e1e" />
        <circle cx="132" cy="117" r="2" fill={led} />
        <rect x="88" y="362" width="224" height="8" rx="3" fill={f.edge} opacity="0.5" />
      </>
    ),
    freezer: (
      <>
        <Shadow w={88} />
        <rect x="130" y="40" width="140" height="330" rx="10" fill={url("body")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="130" y="40" width="140" height="330" rx="10" fill={url("sheen")} />
        <rect x="250" y="120" width="6" height="140" rx="3" fill={f.handle} />
        {[110, 170, 230, 290].map((y) => (
          <line key={y} x1="146" y1={y} x2="236" y2={y} stroke={f.edge} strokeOpacity="0.35" strokeWidth="1" />
        ))}
        <circle cx="150" cy="62" r="2.4" fill={led} />
      </>
    ),
    washer: (
      <>
        <Shadow w={110} />
        <rect x="100" y="70" width="200" height="290" rx="14" fill={url("body")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="100" y="70" width="200" height="56" rx="14" fill={url("panel")} />
        <line x1="102" y1="126" x2="298" y2="126" stroke={f.edge} strokeWidth="1.4" />
        <rect x="114" y="86" width="40" height="24" rx="4" fill={f.dark ? "#0a0a0a" : "#e4e4e1"} stroke={f.edge} strokeWidth="0.8" />
        <rect x="196" y="88" width="50" height="20" rx="3" fill="#0d0d0d" />
        <text x="221" y="102.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={led}>1:28</text>
        <circle cx="272" cy="98" r="13" fill={url("chrome")} stroke={f.edge} />
        <circle cx="272" cy="98" r="7" fill={f.dark ? "#202020" : "#d9d9d6"} />
        <circle cx="200" cy="232" r="76" fill={url("chrome")} />
        <circle cx="200" cy="232" r="66" fill={f.dark ? "#1a1a1a" : "#d6d6d3"} />
        <circle cx="200" cy="232" r="58" fill={url("drum")} />
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          return <circle key={i} cx={Math.round((200 + Math.cos(a) * 42) * 10) / 10} cy={Math.round((232 + Math.sin(a) * 42) * 10) / 10} r="2" fill="#5b6068" opacity="0.6" />;
        })}
        <path d="M152 200 A58 58 0 0 1 214 176" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="100" y="70" width="200" height="290" rx="14" fill={url("sheen")} />
      </>
    ),
    dryer: (
      <>
        <Shadow w={110} />
        <rect x="100" y="70" width="200" height="290" rx="14" fill={url("body")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="100" y="70" width="200" height="56" rx="14" fill={url("panel")} />
        <line x1="102" y1="126" x2="298" y2="126" stroke={f.edge} strokeWidth="1.4" />
        <rect x="120" y="88" width="96" height="20" rx="3" fill="#0d0d0d" />
        <circle cx="134" cy="98" r="3" fill={led} />
        <circle cx="268" cy="98" r="13" fill={url("chrome")} stroke={f.edge} />
        <circle cx="200" cy="232" r="76" fill={url("chrome")} />
        <circle cx="200" cy="232" r="62" fill="#e9eef3" />
        <circle cx="200" cy="232" r="54" fill="#cfd6dd" opacity="0.7" />
        <path d="M150 204 A58 58 0 0 1 212 176" stroke="#fff" strokeOpacity="0.8" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="100" y="70" width="200" height="290" rx="14" fill={url("sheen")} />
      </>
    ),
    oven: (
      <>
        <Shadow w={125} y={330} />
        <rect x="80" y="90" width="240" height="230" rx="8" fill={url("bodyV")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="80" y="90" width="240" height="44" rx="8" fill={url("panel")} />
        <circle cx="112" cy="112" r="11" fill={url("chrome")} stroke={f.edge} />
        <circle cx="288" cy="112" r="11" fill={url("chrome")} stroke={f.edge} />
        <rect x="168" y="102" width="64" height="20" rx="3" fill="#060606" />
        <text x="200" y="116.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={led}>180°</text>
        <rect x="90" y="142" width="220" height="168" rx="6" fill={url("glass")} />
        <rect x="118" y="174" width="164" height="110" rx="8" fill="#000" opacity="0.65" />
        <rect x="122" y="178" width="156" height="102" rx="6" fill={accent ? "#3a0d05" : "#1a1a1a"} opacity="0.85" />
        <line x1="130" y1="250" x2="270" y2="250" stroke={accent ? "#ff6a2a" : "#444"} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="104" y="152" width="192" height="7" rx="3.5" fill={url("chrome")} />
        <path d="M92 144 L180 144 L120 308 L92 308 Z" fill="#fff" opacity="0.06" />
      </>
    ),
    hob: (
      <>
        <Shadow w={150} y={300} />
        <path d="M60 170 L340 170 L370 290 L30 290 Z" fill={url("glass")} />
        <path d="M60 170 L340 170 L370 290 L30 290 Z" fill="none" stroke="#7a7a7a" strokeWidth="1.5" />
        <path d="M30 290 L370 290 L370 298 L30 298 Z" fill="#2a2a2a" />
        {[
          [125, 205, 34],
          [270, 205, 30],
          [115, 258, 40],
          [282, 258, 38],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.42} fill="none" stroke="#8a8a8a" strokeOpacity="0.6" strokeWidth="1.5" />
            {i === 2 && accent ? <ellipse cx={cx} cy={cy} rx={r * 0.75} ry={r * 0.3} fill="none" stroke="#ED1017" strokeWidth="3" opacity="0.85" /> : null}
          </g>
        ))}
        <rect x="170" y="272" width="60" height="8" rx="2" fill="#3a3a3a" />
        <path d="M70 172 L170 172 L120 288 L40 288 Z" fill="#fff" opacity="0.05" />
      </>
    ),
    dishwasher: (
      <>
        <Shadow w={105} />
        <rect x="105" y="60" width="190" height="300" rx="10" fill={url("body")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="105" y="60" width="190" height="34" rx="10" fill={url("panel")} />
        <rect x="120" y="70" width="60" height="14" rx="3" fill="#0d0d0d" />
        <circle cx="128" cy="77" r="2.2" fill={led} />
        {[200, 220, 240, 260].map((x) => (
          <circle key={x} cx={x} cy="77" r="4" fill={f.dark ? "#333" : "#cfcfcc"} />
        ))}
        <rect x="170" y="104" width="60" height="8" rx="4" fill={f.handle} />
        <rect x="105" y="60" width="190" height="300" rx="10" fill={url("sheen")} />
        <rect x="105" y="346" width="190" height="14" rx="4" fill={f.edge} opacity="0.5" />
      </>
    ),
    hood: (
      <>
        <rect x="170" y="30" width="60" height="150" fill={url("body")} stroke={f.edge} />
        <path d="M80 180 L320 180 L320 214 L80 214 Z" fill={url("bodyV")} stroke={f.edge} />
        <path d="M100 214 L300 214 L340 300 L60 300 Z" fill={finish === "black" ? url("glass") : url("body")} stroke={f.edge} />
        <path d="M60 300 L340 300 L340 308 L60 308 Z" fill={f.edge} />
        <rect x="170" y="284" width="60" height="6" rx="2" fill="#0a0a0a" />
        <circle cx="180" cy="287" r="1.6" fill={led} />
        <path d="M104 216 L180 216 L150 298 L66 298 Z" fill="#fff" opacity="0.08" />
        <ellipse cx="200" cy="325" rx="110" ry="8" fill="#fff4cc" opacity="0.35" />
      </>
    ),
    tv: (
      <>
        <Shadow w={120} y={338} />
        <rect x="26" y="70" width="348" height="208" rx="6" fill="#0a0a0a" />
        <rect x="31" y="75" width="338" height="198" rx="3" fill={url("screen")} />
        <path d="M31 210 C120 150 220 260 369 150 L369 273 L31 273 Z" fill="#000" opacity="0.35" />
        <circle cx="290" cy="150" r="70" fill="none" stroke={accent ? "#ff3b30" : "#8aa0d0"} strokeOpacity="0.45" strokeWidth="18" />
        <path d="M31 75 L200 75 L110 273 L31 273 Z" fill="#fff" opacity="0.06" />
        <rect x="26" y="278" width="348" height="6" rx="2" fill={finish === "black" ? "#1a1a1a" : "#3a3c40"} />
        <path d="M120 284 L104 330 L118 330 L136 284 Z" fill="#2a2a2a" />
        <path d="M280 284 L296 330 L282 330 L264 284 Z" fill="#2a2a2a" />
      </>
    ),
    ac: (
      <>
        <rect x="40" y="140" width="320" height="100" rx="20" fill={url("bodyV")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="40" y="140" width="320" height="100" rx="20" fill={url("sheen")} />
        <path d="M56 214 Q200 230 344 214" stroke={f.edge} strokeWidth="2" fill="none" />
        <path d="M60 224 Q200 244 340 224 L336 236 Q200 254 64 236 Z" fill={f.dark ? "#111" : "#d8d8d4"} />
        <rect x="272" y="168" width="44" height="16" rx="3" fill="#f0f0ee" opacity={f.dark ? 0.15 : 0} />
        <text x="294" y="181" textAnchor="middle" fontSize="13" fontFamily="monospace" fill={accent ? "#ED1017" : "#2a9df4"}>22°</text>
        <circle cx="70" cy="174" r="2.4" fill={led} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${120 + i * 60} 262 q10 22 0 44`} stroke="#9ad1ff" strokeOpacity="0.45" strokeWidth="3" fill="none" strokeLinecap="round" />
        ))}
      </>
    ),
    vacuum: (
      <>
        <Shadow w={120} y={340} />
        <path d="M130 330 C110 250 170 210 250 220 C320 228 340 290 320 330 Z" fill={url("bodyV")} stroke={f.edge} />
        <path d="M140 300 C150 250 200 236 250 244" stroke="#fff" strokeOpacity="0.4" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="290" cy="320" r="22" fill="#1a1a1a" />
        <circle cx="290" cy="320" r="10" fill={url("chrome")} />
        <rect x="200" y="236" width="60" height="22" rx="8" fill={accent ? "#ED1017" : "#2a2a2a"} opacity="0.9" />
        <path d="M140 270 C80 240 70 150 120 110 C150 86 180 90 190 60" stroke="#2b2b2b" strokeWidth="12" fill="none" strokeLinecap="round" />
        <rect x="178" y="30" width="22" height="40" rx="6" fill={f.handle} />
      </>
    ),
    robot: (
      <>
        <Shadow w={140} y={290} />
        <ellipse cx="200" cy="262" rx="150" ry="34" fill={f.edge} />
        <ellipse cx="200" cy="250" rx="150" ry="52" fill={url("bodyV")} />
        <ellipse cx="200" cy="244" rx="138" ry="44" fill={url("sheen")} />
        <ellipse cx="200" cy="226" rx="34" ry="12" fill={f.dark ? "#0a0a0a" : "#dcdcd9"} stroke={f.edge} />
        <circle cx="200" cy="226" r="3" fill={led} />
        <path d="M80 244 Q200 290 320 244" stroke={f.edge} strokeOpacity="0.5" fill="none" />
      </>
    ),
    stick: (
      <>
        <Shadow w={90} y={360} />
        <rect x="192" y="40" width="14" height="250" rx="7" fill={url("chrome")} />
        <rect x="170" y="50" width="40" height="80" rx="18" fill={url("bodyV")} stroke={f.edge} />
        <rect x="200" y="58" width="30" height="58" rx="12" fill={accent ? "#ED1017" : "#7a7a7a"} opacity="0.85" />
        <path d="M188 36 Q170 26 168 60" stroke="#2a2a2a" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M130 330 L270 330 L262 356 L138 356 Z" fill={url("bodyV")} stroke={f.edge} />
        <rect x="140" y="350" width="120" height="4" rx="2" fill={accent ? "#ff5a4d" : "#7ab"} opacity="0.8" />
        <rect x="192" y="288" width="16" height="44" rx="4" fill="#2a2a2a" />
      </>
    ),
    microwave: (
      <>
        <Shadow w={140} y={300} />
        <rect x="60" y="120" width="280" height="170" rx="12" fill={url("bodyV")} stroke={f.edge} strokeWidth="1.2" />
        <rect x="74" y="134" width="190" height="142" rx="6" fill={url("glass")} />
        <rect x="90" y="150" width="158" height="110" rx="4" fill={accent ? "#2a0a05" : "#111"} />
        <ellipse cx="169" cy="246" rx="60" ry="8" fill={accent ? "#ff7a3d" : "#555"} opacity="0.25" />
        <rect x="276" y="140" width="50" height="18" rx="3" fill="#060606" />
        <text x="301" y="153" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={led}>0:45</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={280 + c * 15} y={172 + r * 14} width="11" height="8" rx="2" fill={f.dark ? "#2c2c2c" : "#d5d5d2"} />),
        )}
        <circle cx="301" cy="244" r="14" fill={url("chrome")} stroke={f.edge} />
        <path d="M76 136 L150 136 L104 274 L76 274 Z" fill="#fff" opacity="0.06" />
      </>
    ),
    coffee: (
      <>
        <Shadow w={100} />
        <path d="M120 60 Q120 44 136 44 L264 44 Q280 44 280 60 L280 360 L120 360 Z" fill={url("body")} stroke={f.edge} />
        <rect x="140" y="70" width="120" height="44" rx="6" fill="#0b0b0b" />
        <text x="200" y="97" textAnchor="middle" fontSize="12" fontFamily="sans-serif" fill="#e8e8e8">Капучино</text>
        <circle cx="152" cy="92" r="3" fill={led} />
        <rect x="136" y="150" width="128" height="170" rx="6" fill={f.dark ? "#060606" : "#2a2a2a"} />
        <rect x="186" y="150" width="28" height="22" rx="3" fill={url("chrome")} />
        <path d="M178 262 L222 262 L218 304 L182 304 Z" fill="#fff" />
        <path d="M222 272 q14 0 14 12 q0 12 -14 12" stroke="#fff" strokeWidth="4" fill="none" />
        <rect x="140" y="304" width="120" height="10" rx="2" fill={url("chrome")} />
        <path d="M195 176 q-4 20 4 40 M205 176 q4 20 -4 40" stroke="#c8a27a" strokeOpacity="0.7" strokeWidth="2" fill="none" />
      </>
    ),
    kettle: (
      <>
        <Shadow w={90} />
        <rect x="120" y="330" width="170" height="26" rx="10" fill="#1e1e1e" />
        <path d="M140 330 L150 130 Q152 110 172 110 L248 110 Q268 110 270 130 L280 330 Z" fill={url("body")} stroke={f.edge} />
        <path d="M150 130 L118 150 L126 160 L148 152 Z" fill={url("body")} stroke={f.edge} />
        <path d="M270 140 Q320 150 316 230 Q312 290 278 300" stroke="#1e1e1e" strokeWidth="16" fill="none" strokeLinecap="round" />
        <rect x="160" y="96" width="100" height="18" rx="9" fill="#1e1e1e" />
        <rect x="200" y="170" width="10" height="120" rx="5" fill={accent ? "#ED1017" : "#89c6ff"} opacity="0.6" />
        <path d="M160 140 L168 320" stroke="#fff" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
    blender: (
      <>
        <Shadow w={90} />
        <path d="M140 270 L260 270 L270 360 L130 360 Z" fill={url("bodyV")} stroke={f.edge} />
        <circle cx="200" cy="318" r="14" fill={url("chrome")} />
        <circle cx="200" cy="318" r="4" fill={led} />
        <path d="M146 60 L254 60 L240 270 L160 270 Z" fill="#e8f1f6" fillOpacity="0.55" stroke="#9fb3bf" />
        <path d="M152 170 L248 170 L240 270 L160 270 Z" fill={accent ? "#ED1017" : "#f2a65a"} opacity="0.55" />
        <rect x="140" y="46" width="120" height="18" rx="6" fill="#1e1e1e" />
        <path d="M254 90 Q290 96 286 160 Q282 210 246 220" stroke="#9fb3bf" strokeWidth="10" fill="none" />
        <path d="M160 70 L170 260" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
    iron: (
      <>
        <Shadow w={130} y={320} />
        <path d="M70 300 Q90 230 220 220 L330 222 Q346 224 346 240 L346 300 Z" fill={url("bodyV")} stroke={f.edge} />
        <path d="M70 300 L346 300 L346 312 L76 312 Z" fill={url("chrome")} />
        <path d="M150 226 Q170 140 260 140 L320 142 Q338 144 336 162 L330 222" stroke="#1e1e1e" strokeWidth="18" fill="none" strokeLinecap="round" />
        <rect x="200" y="250" width="80" height="26" rx="8" fill={accent ? "#ED1017" : "#3a8ee6"} opacity="0.75" />
        <circle cx="310" cy="262" r="10" fill="#1e1e1e" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("h-full w-full", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {defs}
      {shapes[kind]}
    </svg>
  );
}
