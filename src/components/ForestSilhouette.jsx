// Pure-SVG pine treeline (no image file, ~1KB). Use a unique `id` per instance on a page.
const A = "M24 96 V88 H8 L20 70 H12 L22 52 H16 L28 28 L40 52 H34 L44 70 H36 L48 88 H32 V96 Z";
const B = "M84 96 V90 H66 L78 72 H70 L80 54 H74 L83 40 H79 L88 14 L97 40 H93 L102 54 H96 L106 72 H98 L110 90 H92 V96 Z";

export default function ForestSilhouette({ id = "pines", fill = "#0D241A", height = 96, className = "" }) {
  return (
    <svg aria-hidden="true" focusable="false" width="100%" height={height} className={`block ${className}`}>
      <defs>
        <pattern id={`${id}-back`} width="120" height="96" patternUnits="userSpaceOnUse" patternTransform="translate(44 0)">
          <g transform="scale(0.7) translate(0 41)" fill={fill}>
            <path d={A} />
            <path d={B} />
          </g>
        </pattern>
        <pattern id={`${id}-front`} width="120" height="96" patternUnits="userSpaceOnUse">
          <g fill={fill}>
            <path d={A} />
            <path d={B} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-back)`} opacity="0.45" />
      <rect width="100%" height="100%" fill={`url(#${id}-front)`} />
      <rect y="92" width="100%" height="4" fill={fill} />
    </svg>
  );
}
