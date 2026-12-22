/**
 * Векторные интерьеры для интерактивного шоурума (координаты 1600×900).
 * Только декор: стены, пол, мебель, свет. Техника накладывается поверх
 * через ApplianceVisual в InteractiveHome.
 */
import type { ReactNode } from "react";

export type RoomId = "kitchen" | "living" | "laundry" | "bedroom";

export const SCENE_W = 1600;
export const SCENE_H = 900;
const FLOOR = 720;

function Defs({ id, wall, floor }: { id: string; wall: [string, string]; floor: [string, string] }) {
  return (
    <defs>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={wall[0]} />
        <stop offset="1" stopColor={wall[1]} />
      </linearGradient>
      <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={floor[0]} />
        <stop offset="1" stopColor={floor[1]} />
      </linearGradient>
      <radialGradient id={`${id}-sun`} cx="0.12" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#FFF6E6" stopOpacity="0.75" />
        <stop offset="0.55" stopColor="#FFF6E6" stopOpacity="0.08" />
        <stop offset="1" stopColor="#FFF6E6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFDF7" stopOpacity="0.55" />
        <stop offset="1" stopColor="#FFFDF7" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E9F0F4" />
        <stop offset="0.6" stopColor="#F8F6F0" />
        <stop offset="1" stopColor="#FFFFFF" />
      </linearGradient>
      <linearGradient id={`${id}-ceilShade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.16" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-floorShade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.22" />
        <stop offset="0.25" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.18" />
      </linearGradient>
      <radialGradient id={`${id}-contact`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.38" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-oak`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#B88E62" />
        <stop offset="0.5" stopColor="#C9A174" />
        <stop offset="1" stopColor="#A97F55" />
      </linearGradient>
      <linearGradient id={`${id}-stone`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2C2B29" />
        <stop offset="0.5" stopColor="#3A3936" />
        <stop offset="1" stopColor="#262523" />
      </linearGradient>
    </defs>
  );
}

/** Пол с перспективой: доски сходятся к точке схода */
function Floor({ id, plank = "rgba(60,35,15,0.14)" }: { id: string; plank?: string }) {
  const vx = 800;
  const vy = 260;
  const k = (SCENE_H - vy) / (FLOOR - vy);
  const lines: ReactNode[] = [];
  for (let i = -16; i <= 16; i++) {
    const x0 = vx + i * 92;
    const x1 = vx + i * 92 * k;
    lines.push(<line key={`v${i}`} x1={x0} y1={FLOOR} x2={x1} y2={SCENE_H} stroke={plank} strokeWidth="1.2" />);
  }
  [740, 768, 806, 856].forEach((y, i) =>
    lines.push(
      <line key={`h${i}`} x1={0} y1={y} x2={SCENE_W} y2={y} stroke={plank} strokeOpacity="0.5" strokeWidth="1" strokeDasharray={`${180 + i * 60} ${90 + i * 40}`} strokeDashoffset={i * 70} />,
    ),
  );
  return (
    <g>
      <rect x="0" y={FLOOR} width={SCENE_W} height={SCENE_H - FLOOR} fill={`url(#${id}-floor)`} />
      {lines}
      <rect x="0" y={FLOOR} width={SCENE_W} height={SCENE_H - FLOOR} fill={`url(#${id}-floorShade)`} />
      <rect x="0" y={FLOOR - 14} width={SCENE_W} height="14" fill="#F3F1EC" />
      <rect x="0" y={FLOOR - 1} width={SCENE_W} height="2" fill="#000" opacity="0.12" />
    </g>
  );
}

function Window({ id, x, y, w, h }: { id: string; x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx="4" fill="#F4F2EE" />
      <rect x={x - 14} y={y + h + 6} width={w + 28} height="14" fill="#E2DED7" />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-sky)`} />
      {/* силуэты деревьев/гор */}
      <path d={`M${x} ${y + h * 0.62} Q${x + w * 0.3} ${y + h * 0.5} ${x + w * 0.55} ${y + h * 0.6} T${x + w} ${y + h * 0.56} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#CBD6D2" opacity="0.55" />
      <path d={`M${x} ${y + h * 0.78} Q${x + w * 0.4} ${y + h * 0.7} ${x + w} ${y + h * 0.8} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#AFC2B5" opacity="0.5" />
      <rect x={x + w / 2 - 5} y={y} width="10" height={h} fill="#EDEAE4" />
      <rect x={x} y={y + h * 0.42} width={w} height="10" fill="#EDEAE4" />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#D9D5CE" strokeWidth="4" />
      <path d={`M${x} ${y} L${x + w * 0.35} ${y} L${x} ${y + h * 0.5} Z`} fill="#fff" opacity="0.35" />
    </g>
  );
}

function Beam({ id, d, opacity = 0.5 }: { id: string; d: string; opacity?: number }) {
  return <path d={d} fill={`url(#${id}-beam)`} opacity={opacity} style={{ mixBlendMode: "screen" }} />;
}

function Contact({ id, cx, cy, rx, ry = 14 }: { id: string; cx: number; cy: number; rx: number; ry?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-contact)`} />;
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-50, -25, 0, 25, 50, -38, 38].map((a, i) => (
        <path key={i} d={`M0 0 Q${a * 0.6} -60 ${a * 1.2} ${-110 - (i % 3) * 22}`} stroke="#4F6B4A" strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
      {[-50, -25, 0, 25, 50, -38, 38].map((a, i) => (
        <ellipse key={`l${i}`} cx={a * 1.2} cy={-110 - (i % 3) * 22} rx="16" ry="8" transform={`rotate(${a} ${a * 1.2} ${-110 - (i % 3) * 22})`} fill={i % 2 ? "#5D7D57" : "#6F8F66"} />
      ))}
      <path d="M-34 0 L34 0 L26 62 L-26 62 Z" fill="#E9E4DC" />
      <path d="M-34 0 L34 0 L33 8 L-33 8 Z" fill="#D7D0C5" />
    </g>
  );
}

/* ——— Кухня ——— */
function Kitchen() {
  const id = "rk";
  const front = "#E7E3DC";
  const gap = "#C9C3B9";
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <Defs id={id} wall={["#EFECE7", "#DCD7CF"]} floor={["#C29A6E", "#946C45"]} />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-wall)`} />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-sun)`} />
      <rect width={SCENE_W} height="120" fill={`url(#${id}-ceilShade)`} />
      <Window id={id} x={70} y={120} w={220} h={420} />
      <Floor id={id} />
      {/* фартук */}
      <rect x="790" y="330" width="760" height="120" fill="#D4CEC4" />
      {[850, 960, 1070, 1180, 1290, 1400, 1510].map((x) => (
        <line key={x} x1={x} y1="330" x2={x} y2="450" stroke="#fff" strokeOpacity="0.35" />
      ))}
      <line x1="790" y1="390" x2="1550" y2="390" stroke="#fff" strokeOpacity="0.35" />
      {/* верхние шкафы */}
      <rect x="790" y="120" width="150" height="210" fill={front} />
      <rect x="1280" y="120" width="270" height="210" fill={front} />
      <line x1="1407" y1="120" x2="1407" y2="330" stroke={gap} strokeWidth="2" />
      <rect x="790" y="326" width="150" height="4" fill="#000" opacity="0.08" />
      <rect x="1280" y="326" width="270" height="4" fill="#000" opacity="0.08" />
      <rect x="790" y="330" width="150" height="14" fill="#000" opacity="0.06" />
      <rect x="1280" y="330" width="270" height="14" fill="#000" opacity="0.06" />
      {/* подсветка под шкафами */}
      <rect x="1270" y="330" width="275" height="60" fill="#FFF3D6" opacity="0.28" />
      {/* колонна */}
      <rect x="560" y="120" width="230" height="600" fill={front} />
      <rect x="560" y="120" width="230" height="600" fill="#000" opacity="0.03" />
      <rect x="580" y="150" width="190" height="70" rx="3" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="580" y="580" width="190" height="56" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="580" y="642" width="190" height="56" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="650" y="588" width="50" height="4" rx="2" fill="#8E8A83" />
      <rect x="650" y="650" width="50" height="4" rx="2" fill="#8E8A83" />
      {/* холодильник: ниша */}
      <rect x="320" y="170" width="240" height="550" fill="#000" opacity="0.05" />
      <Contact id={id} cx={442} cy={722} rx={140} ry={12} />
      {/* нижние шкафы */}
      <rect x="790" y="470" width="760" height="232" fill={front} />
      <rect x="790" y="700" width="760" height="20" fill="#2A2928" />
      <rect x="960" y="478" width="300" height="70" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="960" y="554" width="300" height="70" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="960" y="630" width="300" height="66" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      {[492, 568, 644].map((y) => (
        <rect key={y} x="1075" y={y} width="70" height="4" rx="2" fill="#8E8A83" />
      ))}
      <rect x="1266" y="478" width="138" height="218" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="1410" y="478" width="136" height="218" rx="2" fill="none" stroke={gap} strokeWidth="2" />
      <rect x="1385" y="500" width="4" height="60" rx="2" fill="#8E8A83" />
      <rect x="1427" y="500" width="4" height="60" rx="2" fill="#8E8A83" />
      {/* столешница */}
      <path d="M782 440 L1558 440 L1558 452 L782 452 Z" fill="#4A4844" />
      <rect x="782" y="452" width="776" height="20" fill={`url(#${id}-stone)`} />
      <rect x="782" y="452" width="776" height="2" fill="#fff" opacity="0.18" />
      {/* декор: доска, миска */}
      <rect x="1460" y="360" width="56" height="82" rx="8" fill={`url(#${id}-oak)`} />
      <circle cx="1488" cy="372" r="5" fill="#DCD7CF" />
      <path d="M1180 418 Q1210 446 1240 418 Z" fill="#F4F2ED" stroke="#CFC9BF" />
      <circle cx="1200" cy="414" r="9" fill="#E3A33A" />
      <circle cx="1218" cy="412" r="10" fill="#D23A2B" />
      <Beam id={id} d="M290 120 L520 120 L1100 900 L380 900 Z" opacity={0.35} />
    </svg>
  );
}

/* ——— Гостиная ——— */
function Living() {
  const id = "rl";
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <Defs id={id} wall={["#E6E1DA", "#CFC8BE"]} floor={["#B8936A", "#86603C"]} />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-wall)`} />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-sun)`} />
      {/* реечная панель */}
      <rect x="820" y="0" width="660" height={FLOOR} fill="#6B4E33" />
      {Array.from({ length: 33 }, (_, i) => (
        <rect key={i} x={826 + i * 20} y="0" width="13" height={FLOOR} fill={i % 3 ? "#7D5C3D" : "#86643F"} />
      ))}
      <rect x="820" y="0" width="660" height={FLOOR} fill="#000" opacity="0.12" />
      <rect width={SCENE_W} height="120" fill={`url(#${id}-ceilShade)`} />
      <Floor id={id} />
      {/* ковёр */}
      <path d="M260 760 L1340 760 L1480 880 L120 880 Z" fill="#5B554F" />
      <path d="M260 760 L1340 760 L1480 880 L120 880 Z" fill="none" stroke="#4A4540" strokeWidth="6" />
      <path d="M300 772 L1300 772 L1420 868 L180 868 Z" fill="none" stroke="#6B645D" strokeWidth="2" />
      {/* картина: фирменное кольцо */}
      <rect x="300" y="200" width="250" height="250" fill="#F7F5F1" stroke="#1A1A1A" strokeWidth="8" />
      <circle cx="425" cy="325" r="72" fill="none" stroke="#ED1017" strokeWidth="26" />
      <rect x="300" y="452" width="250" height="10" fill="#000" opacity="0.06" />
      {/* диван */}
      <Contact id={id} cx={420} cy={724} rx={330} ry={16} />
      <rect x="110" y="520" width="620" height="120" rx="34" fill="#BDB4A7" />
      <rect x="140" y="540" width="270" height="110" rx="30" fill="#CFC6B9" />
      <rect x="430" y="540" width="270" height="110" rx="30" fill="#CBC2B4" />
      <rect x="90" y="600" width="660" height="92" rx="30" fill="#C6BDB0" />
      <rect x="120" y="606" width="290" height="30" rx="15" fill="#D6CEC2" />
      <rect x="430" y="606" width="290" height="30" rx="15" fill="#D3CABD" />
      <rect x="70" y="560" width="70" height="140" rx="30" fill="#B5AC9F" />
      <rect x="700" y="560" width="70" height="140" rx="30" fill="#B5AC9F" />
      <rect x="120" y="690" width="10" height="30" fill="#2A2A2A" />
      <rect x="710" y="690" width="10" height="30" fill="#2A2A2A" />
      <rect x="180" y="540" width="84" height="74" rx="20" fill="#ED1017" transform="rotate(-8 222 577)" />
      <rect x="574" y="544" width="80" height="70" rx="20" fill="#2B2B2B" transform="rotate(7 614 579)" />
      {/* торшер */}
      <line x1="790" y1="300" x2="790" y2="716" stroke="#1A1A1A" strokeWidth="5" />
      <ellipse cx="790" cy="718" rx="34" ry="6" fill="#1A1A1A" />
      <path d="M748 300 L832 300 L816 240 L764 240 Z" fill="#F2ECE2" />
      <ellipse cx="790" cy="300" rx="42" ry="6" fill="#FFE9C2" />
      <ellipse cx="790" cy="330" rx="160" ry="90" fill={`url(#${id}-sun)`} opacity="0.45" />
      {/* тумба */}
      <Contact id={id} cx={1140} cy={722} rx={300} ry={10} />
      <rect x="860" y="596" width="560" height="96" rx="6" fill="#2A2725" />
      <rect x="860" y="596" width="560" height="6" rx="3" fill="#3C3936" />
      {[1000, 1140, 1280].map((x) => (
        <line key={x} x1={x} y1="608" x2={x} y2="684" stroke="#000" strokeOpacity="0.5" strokeWidth="2" />
      ))}
      <rect x="880" y="692" width="8" height="26" fill="#1A1A1A" />
      <rect x="1392" y="692" width="8" height="26" fill="#1A1A1A" />
      {/* декор на тумбе */}
      <rect x="1310" y="540" width="70" height="56" rx="4" fill="#D7CFC2" />
      <rect x="1316" y="526" width="58" height="16" rx="3" fill="#ED1017" />
      <path d="M900 596 Q905 540 925 540 Q945 540 950 596 Z" fill="#E8E2D8" />
      <Plant x={1530} y={650} s={1.05} />
      <Beam id={id} d="M0 60 L180 60 L760 900 L0 900 Z" opacity={0.3} />
    </svg>
  );
}

/* ——— Прачечная ——— */
function Laundry() {
  const id = "rd";
  const tiles: ReactNode[] = [];
  for (let r = 0; r < 12; r++) {
    const y = 380 + r * 30;
    if (y >= FLOOR) break;
    tiles.push(<line key={`r${r}`} x1="0" y1={y} x2={SCENE_W} y2={y} stroke="#C9CFD1" strokeOpacity="0.7" />);
    for (let c = 0; c < 28; c++) {
      const x = c * 64 + (r % 2 ? 32 : 0);
      tiles.push(<line key={`c${r}-${c}`} x1={x} y1={y} x2={x} y2={y + 30} stroke="#C9CFD1" strokeOpacity="0.7" />);
    }
  }
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <Defs id={id} wall={["#F1F2F0", "#E1E4E3"]} floor={["#CFCBC4", "#A9A49B"]} />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-wall)`} />
      <rect x="0" y="380" width={SCENE_W} height={FLOOR - 380} fill="#EEF1F1" />
      {tiles}
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-sun)`} transform="scale(-1 1) translate(-1600 0)" />
      <rect width={SCENE_W} height="120" fill={`url(#${id}-ceilShade)`} />
      <Window id={id} x={1290} y={110} w={220} h={340} />
      <Floor id={id} plank="rgba(0,0,0,0.08)" />
      {/* полка с полотенцами */}
      <rect x="300" y="200" width="700" height="14" fill={`url(#${id}-oak)`} />
      <rect x="300" y="214" width="700" height="6" fill="#000" opacity="0.08" />
      {[
        [340, "#F3EFE7"],
        [340, "#D9D2C6", 26],
        [340, "#ED1017", 52],
      ].map(([x, c, dy], i) => (
        <rect key={i} x={Number(x)} y={174 - Number(dy ?? 0)} width="120" height="26" rx="10" fill={String(c)} />
      ))}
      <path d="M540 120 L700 120 L690 200 L550 200 Z" fill="#CDB89A" />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={556 + i * 24} y1="124" x2={560 + i * 22} y2="196" stroke="#B49C7C" strokeWidth="2" />
      ))}
      <rect x="770" y="130" width="34" height="70" rx="8" fill="#FFFFFF" stroke="#D8D8D6" />
      <rect x="776" y="118" width="22" height="14" rx="3" fill="#ED1017" />
      <rect x="820" y="150" width="40" height="50" rx="8" fill="#DCE7EA" stroke="#C8D4D8" />
      <Plant x={940} y={200} s={0.55} />
      {/* столешница */}
      <Contact id={id} cx={650} cy={722} rx={380} ry={12} />
      <rect x="290" y="372" width="720" height="22" fill={`url(#${id}-oak)`} />
      <rect x="290" y="394" width="720" height="8" fill="#000" opacity="0.12" />
      <rect x="300" y="402" width="700" height="318" fill="#000" opacity="0.06" />
      {/* корзина */}
      <Contact id={id} cx={1400} cy={722} rx={110} ry={10} />
      <path d="M1320 560 L1480 560 L1466 718 L1334 718 Z" fill="#D9C8AE" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1="1324" y1={580 + i * 20} x2="1476" y2={580 + i * 20} stroke="#BFAA8B" strokeWidth="3" />
      ))}
      <path d="M1330 560 Q1360 520 1400 548 Q1440 520 1470 560 Z" fill="#F3EFE7" />
      <Beam id={id} d="M1290 110 L1510 110 L1100 900 L560 900 Z" opacity={0.3} />
    </svg>
  );
}

/* ——— Спальня ——— */
function Bedroom() {
  const id = "rb";
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <Defs id={id} wall={["#DCD5CB", "#C5BCB0"]} floor={["#A98564", "#7A583A"]} />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-wall)`} />
      {/* акцентная стена */}
      <rect x="360" y="0" width="760" height={FLOOR} fill="#3E4441" />
      <rect x="360" y="0" width="760" height={FLOOR} fill={`url(#${id}-sun)`} opacity="0.5" />
      <rect width={SCENE_W} height={FLOOR} fill={`url(#${id}-sun)`} opacity="0.7" />
      <rect width={SCENE_W} height="120" fill={`url(#${id}-ceilShade)`} />
      <Window id={id} x={70} y={130} w={190} h={380} />
      <Floor id={id} />
      {/* картины */}
      <rect x="560" y="250" width="140" height="100" fill="#EDE7DD" stroke="#C9A77C" strokeWidth="5" />
      <path d="M570 330 Q610 280 650 320 T690 300 L690 340 L570 340 Z" fill="#B8A48A" />
      <rect x="780" y="250" width="140" height="100" fill="#EDE7DD" stroke="#C9A77C" strokeWidth="5" />
      <circle cx="850" cy="300" r="26" fill="none" stroke="#ED1017" strokeWidth="9" />
      {/* кровать */}
      <Contact id={id} cx={740} cy={724} rx={400} ry={16} />
      <rect x="420" y="400" width="640" height="300" rx="26" fill="#BFB3A3" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={420 + (i + 1) * 80} y1="410" x2={420 + (i + 1) * 80} y2="560" stroke="#A99C8A" strokeWidth="3" />
      ))}
      <rect x="470" y="520" width="240" height="80" rx="26" fill="#F7F5F1" />
      <rect x="770" y="520" width="240" height="80" rx="26" fill="#F3F0EA" />
      <rect x="560" y="560" width="160" height="60" rx="20" fill="#9AA79C" />
      <rect x="440" y="590" width="600" height="110" rx="18" fill="#F5F2EC" />
      <path d="M440 620 L1040 620 L1040 700 L440 700 Z" fill="#EAE4DA" />
      <rect x="440" y="648" width="600" height="38" fill="#8E2A22" />
      <rect x="440" y="686" width="600" height="14" fill="#6E1F19" />
      <rect x="450" y="700" width="14" height="20" fill="#2A2A2A" />
      <rect x="1016" y="700" width="14" height="20" fill="#2A2A2A" />
      {/* тумбы */}
      {[270, 1120].map((x) => (
        <g key={x}>
          <Contact id={id} cx={x + 70} cy={722} rx={90} ry={8} />
          <rect x={x} y="590" width="140" height="110" rx="6" fill="#E6DED2" />
          <line x1={x + 8} y1="645" x2={x + 132} y2="645" stroke="#C9BFB0" strokeWidth="2" />
          <rect x={x + 55} y="614" width="30" height="4" rx="2" fill="#9C907F" />
          <rect x={x + 55} y="668" width="30" height="4" rx="2" fill="#9C907F" />
          <rect x={x + 10} y="700" width="8" height="20" fill="#2A2A2A" />
          <rect x={x + 122} y="700" width="8" height="20" fill="#2A2A2A" />
        </g>
      ))}
      {/* лампа справа */}
      <path d="M1170 590 L1220 590 L1210 530 L1180 530 Z" fill="#2A2A2A" />
      <path d="M1150 530 L1240 530 L1225 470 L1165 470 Z" fill="#F3ECE0" />
      <ellipse cx="1195" cy="470" rx="70" ry="30" fill="#FFF1D2" opacity="0.35" />
      {/* чашки у чайника */}
      <rect x="372" y="568" width="24" height="22" rx="5" fill="#F7F5F1" stroke="#CFC8BD" />
      {/* комод */}
      <Contact id={id} cx={1430} cy={722} rx={170} ry={10} />
      <rect x="1290" y="520" width="290" height="182" rx="6" fill="#D9CFC1" />
      {[560, 610, 660].map((y) => (
        <g key={y}>
          <line x1="1298" y1={y - 16} x2="1572" y2={y - 16} stroke="#C2B6A5" strokeWidth="2" />
          <rect x="1415" y={y - 2} width="40" height="4" rx="2" fill="#9C907F" />
        </g>
      ))}
      <rect x="1300" y="702" width="8" height="18" fill="#2A2A2A" />
      <rect x="1562" y="702" width="8" height="18" fill="#2A2A2A" />
      <Beam id={id} d="M260 130 L420 130 L980 900 L300 900 Z" opacity={0.28} />
    </svg>
  );
}

export const roomScenes: Record<RoomId, () => ReactNode> = {
  kitchen: Kitchen,
  living: Living,
  laundry: Laundry,
  bedroom: Bedroom,
};
