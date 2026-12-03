import { cn } from "@/lib/utils";

/**
 * Official Intactic brand mark (2026) — traced 1:1 from the client's
 * uploaded logo. Geometry is EXACT: five sharp squares in a quincunx
 * (dice-5) arrangement, each satellite corner-kissing the 287-unit center
 * square (the largest). Wordmark: vector trace of the original letterforms
 * (IoU 0.997 against the source render) — light geometric sans with the
 * signature square tittle on the "i".
 */

// [x, y, size] in the symbol's own 682x752 viewBox
const MARK_SQUARES = [
  [0, 67, 165], // NW — smallest top satellite
  [429, 0, 233], // NE
  [154, 221, 287], // C — anchor, largest
  [47, 497, 118], // SW — smallest
  [427, 498, 254], // SE
] as const;

// Wordmark outline, traced at source resolution (3690x830 crop space).
const WORDMARK_PATH =
  "M1471.5 803.4C1438.9 799.9 1410.3 791.7 1382.4 778.0C1323.4 748.9 1276.7 696.3 1251.8 631.0C1237.2 592.6 1230.8 556.4 1230.8 512.0C1230.8 489.1 1231.9 473.9 1235.1 454.5C1245.3 392.9 1271.9 338.7 1312.2 297.9C1356.7 252.6 1408.4 227.9 1473.0 220.9C1489.1 219.2 1525.5 219.5 1541.8 221.4C1581.7 226.2 1615.4 238.3 1645.6 258.6C1667.4 273.2 1687.3 291.9 1701.3 310.8L1707.5 319.1L1708.0 273.8L1708.5 228.5L1751.0 228.5L1793.5 228.5L1793.8 512.2L1794.0 796.0L1751.0 796.0L1708.0 796.0L1707.8 751.2L1707.5 706.5L1701.4 714.5C1693.2 725.2 1678.4 740.7 1668.5 749.0C1621.9 787.9 1570.9 805.2 1504.0 804.9C1493.3 804.8 1478.7 804.2 1471.5 803.4ZM2161.0 804.4C2159.1 804.2 2153.0 803.5 2147.5 802.9C2086.6 796.6 2033.2 771.0 1989.6 727.5C1971.4 709.3 1957.1 690.1 1944.2 666.5C1918.5 619.7 1906.1 569.5 1906.0 512.4C1906.0 467.7 1913.0 429.3 1928.2 391.0C1957.0 318.5 2014.8 261.0 2084.0 236.0C2116.0 224.5 2145.4 219.8 2185.5 219.8C2237.7 219.8 2278.2 228.6 2318.5 248.5C2373.8 275.8 2417.7 321.5 2441.9 376.8C2445.3 384.6 2453.0 405.2 2453.0 406.6C2453.0 406.8 2432.3 407.0 2407.1 407.0L2361.2 407.0L2354.7 393.8C2345.0 373.9 2335.4 360.5 2319.8 345.2C2286.7 312.7 2246.4 297.0 2196.0 297.0C2144.0 297.0 2101.4 312.3 2063.0 344.7C2028.7 373.7 2003.6 419.4 1995.1 468.1C1986.2 519.6 1993.2 572.1 2015.0 616.5C2041.5 670.6 2087.8 708.3 2144.0 721.6C2175.7 729.2 2215.1 729.3 2244.5 721.9C2284.6 711.9 2319.3 687.0 2343.4 651.0C2348.8 642.9 2360.0 621.4 2360.0 619.1C2360.0 618.3 2373.5 618.0 2406.4 618.0L2452.9 618.0L2449.6 627.8C2437.0 664.9 2417.1 697.0 2389.0 725.0C2345.0 769.0 2292.9 794.2 2228.0 802.6C2217.1 804.0 2168.8 805.3 2161.0 804.4ZM3381.0 804.4C3379.1 804.2 3373.0 803.5 3367.5 802.9C3237.7 789.4 3141.0 685.5 3127.5 545.1C3116.4 429.8 3162.4 323.1 3248.0 265.1C3285.4 239.8 3321.2 226.8 3368.5 221.4C3387.0 219.2 3424.6 219.3 3443.5 221.4C3499.3 227.8 3544.6 245.9 3586.0 278.6C3616.0 302.1 3640.1 332.1 3657.0 366.5C3663.1 378.8 3673.0 403.8 3673.0 406.6C3673.0 406.8 3652.3 407.0 3627.0 407.0L3581.0 407.0L3579.9 404.3C3579.3 402.8 3576.6 397.0 3573.9 391.5C3551.7 347.3 3512.1 314.9 3465.7 302.9C3451.4 299.2 3442.0 298.0 3423.0 297.4C3364.3 295.4 3315.4 313.4 3276.3 351.3C3257.7 369.3 3245.6 385.7 3235.0 407.4C3221.2 435.7 3214.2 463.0 3212.0 496.6C3207.9 561.5 3229.1 624.1 3270.0 667.4C3283.8 682.0 3306.8 698.8 3325.2 707.8C3353.0 721.3 3380.2 727.1 3416.0 727.2C3437.0 727.2 3448.9 725.8 3466.0 721.5C3512.5 709.7 3552.4 676.6 3574.6 631.3L3581.1 618.0L3627.1 618.0C3652.3 618.0 3673.0 618.2 3673.0 618.5C3673.0 618.7 3671.3 623.8 3669.1 629.7C3655.4 667.8 3637.4 696.5 3609.5 724.6C3565.0 769.4 3514.1 794.0 3448.0 802.6C3437.1 804.0 3388.9 805.3 3381.0 804.4ZM27.2 420.2L27.5 44.5L70.0 44.5L112.5 44.5L112.8 420.2L113.0 796.0L70.0 796.0L27.0 796.0L27.2 420.2ZM278.0 512.0L278.0 228.0L320.8 228.2L363.5 228.5L364.0 271.9L364.5 315.2L373.4 304.6C395.7 277.9 428.3 251.6 454.7 238.9C481.8 225.8 511.7 219.8 550.5 219.8C583.7 219.8 606.1 223.8 635.0 234.7C683.8 253.2 723.4 288.1 749.7 336.0C765.5 364.7 775.2 400.9 778.0 441.8C778.6 451.5 779.0 519.4 779.0 626.6L779.0 796.0L736.0 796.0L693.0 796.0L693.0 622.7C693.0 433.1 693.2 439.4 687.1 414.9C675.8 369.4 647.1 332.6 607.5 312.8C569.0 293.5 513.9 291.7 470.3 308.4C419.4 327.8 381.1 371.7 368.5 425.0C364.0 444.1 364.0 443.7 364.0 624.7L364.0 796.0L321.0 796.0L278.0 796.0L278.0 512.0ZM968.0 550.0L968.0 304.0L910.2 303.8L852.5 303.5L852.5 266.0L852.5 228.5L910.2 228.2L968.0 228.0L968.0 126.5L968.0 25.0L1010.8 25.2L1053.5 25.5L1053.8 126.7L1054.0 228.0L1119.0 228.0L1184.0 228.0L1184.0 266.0L1184.0 304.0L1119.0 304.0L1054.0 304.0L1054.0 550.0L1054.0 796.0L1011.0 796.0L968.0 796.0L968.0 550.0ZM2620.0 550.0L2620.0 304.0L2562.0 304.0L2504.0 304.0L2504.0 266.0L2504.0 228.0L2562.0 228.0L2620.0 228.0L2620.0 126.5L2620.0 25.0L2662.5 25.0L2705.0 25.0L2705.0 126.5L2705.0 228.0L2770.2 228.2L2835.5 228.5L2835.5 266.0L2835.5 303.5L2770.2 303.8L2705.0 304.0L2705.0 550.0L2705.0 796.0L2662.5 796.0L2620.0 796.0L2620.0 550.0ZM2928.2 512.2L2928.5 228.5L2971.0 228.5L3013.5 228.5L3013.8 512.2L3014.0 796.0L2971.0 796.0L2928.0 796.0L2928.2 512.2ZM1548.5 725.4C1589.0 720.1 1619.9 705.2 1649.1 677.2C1682.2 645.4 1703.3 600.5 1710.5 545.9C1712.8 529.2 1712.8 495.0 1710.5 478.0C1701.7 411.0 1671.8 358.8 1624.1 326.9C1595.3 307.7 1565.1 298.7 1524.5 297.3C1456.7 295.0 1402.4 318.9 1362.4 368.5C1314.5 427.9 1302.1 525.1 1332.7 603.0C1349.5 645.9 1377.5 679.6 1414.7 701.7C1451.2 723.4 1499.3 731.9 1548.5 725.4ZM2925.0 77.5L2925.0 22.0L2971.0 22.0L3017.0 22.0L3017.0 77.5L3017.0 133.0L2971.0 133.0L2925.0 133.0L2925.0 77.5Z";

/** Symbol only — inherits color via `fill="currentColor"`. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 682 752"
      fill="currentColor"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {MARK_SQUARES.map(([x, y, s]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={s} height={s} />
      ))}
    </svg>
  );
}

/**
 * Full lockup — symbol + wordmark. `tone` picks the ink color.
 *
 * Download protection (client request, 2026-12-03: "লোগো সরাসরি
 * হেডার এবং ফুটার থেকে ডাউনলোড করা যাবেনা — যতটুকু পসিবল"): the mark
 * is an INLINE svg (no src URL to fetch), the graphic itself is
 * pointer-events-none + select-none so the browser's image context
 * menu and text/element selection never engage it — every usage wraps
 * it in a link that additionally blocks onContextMenu/onDragStart.
 */
export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <svg
      viewBox="0 0 4550 783"
      role="img"
      aria-label="Intactic"
      fill="currentColor"
      className={cn(
        "pointer-events-none select-none",
        "h-[20px] w-auto sm:h-[22px] md:h-6 lg:h-7",
        tone === "light" ? "text-white" : "text-ink",
        className
      )}
    >
      {/* symbol sits 22 units lower than the wordmark's cap line */}
      {MARK_SQUARES.map(([x, y, s]) => (
        <rect key={`${x}-${y}`} x={x} y={y + 22} width={s} height={s} />
      ))}
      <g transform="translate(877 -22)">
        <path d={WORDMARK_PATH} />
      </g>
    </svg>
  );
}

/**
 * The one way a logo may appear on the site: wrapped in a home link
 * with every save/download vector closed (right-click menu, drag-out,
 * iOS long-press callout, selection). Client request, 2026-12-03:
 * "যেকোনো পেজ থেকে বা যেকোনো জায়গা থেকে লোগো তে ক্লিক করলে
 * হোমপেজে রিডাইরেক্ট করবে" — the link ALWAYS targets "/". `children`
 * stays open so the header views can keep their motion color spans.
 */
export function LogoLink({
  children,
  className,
  onClick,
  label = "Intactic — home",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  label?: string;
}) {
  const block = (e: React.SyntheticEvent) => e.preventDefault();
  return (
    <a
      href="/"
      aria-label={label}
      onClick={onClick}
      onContextMenu={block}
      onDragStart={block}
      draggable={false}
      className={cn("inline-flex select-none", className)}
      style={{ WebkitTouchCallout: "none", WebkitUserSelect: "none" }}
    >
      {children}
    </a>
  );
}
