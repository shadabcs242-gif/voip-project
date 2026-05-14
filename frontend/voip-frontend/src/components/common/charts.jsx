import { useMemo, useState } from "react";
import { Box, Typography, Avatar, useTheme } from "@mui/material";

/* ------------------------------------------------------------------ */
/* Sparkline – tiny inline trend chart                                  */
/* ------------------------------------------------------------------ */

export function Sparkline({ data, color = "#2563EB", width = 96, height = 32 }) {
  const path = useMemo(() => {
    if (!data || data.length < 2) return { line: "", area: "" };
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const stepX = width / (data.length - 1);

    const points = data.map((v, i) => {
      const x = i * stepX;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return [x, y];
    });

    const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
    const area = `${line} L${width},${height} L0,${height} Z`;
    return { line, area };
  }, [data, width, height]);

  const id = `sparkline-grad-${color.replace("#", "")}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={path.area} fill={`url(#${id})`} />
      <path d={path.line} fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* AreaChart – larger labeled chart for the Dashboard                   */
/* ------------------------------------------------------------------ */

export function AreaChart({ data, labels, color = "#2563EB", height = 220 }) {
  const theme = useTheme();
  const [hover, setHover] = useState(null);

  const w = 600;
  const h = height;
  const padL = 32, padR = 12, padT = 16, padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const max = Math.max(...data) * 1.15 || 1;
  const min = 0;
  const stepX = innerW / (data.length - 1);

  const points = data.map((v, i) => {
    const x = padL + i * stepX;
    const y = padT + innerH - ((v - min) / (max - min)) * innerH;
    return [x, y];
  });

  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const area = `${line} L${padL + innerW},${padT + innerH} L${padL},${padT + innerH} Z`;

  const yTicks = 4;
  const tickVals = Array.from({ length: yTicks + 1 }, (_, i) => Math.round((max / yTicks) * i));

  const gradId = `area-grad-${color.replace("#", "")}`;
  const gridColor = theme.palette.divider;
  const textColor = theme.palette.text.secondary;
  const mutedTextColor = theme.palette.text.disabled;

  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        width="100%"
        height={h}
        preserveAspectRatio="none"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%"   stopColor={color} stopOpacity="0.30" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Y grid lines */}
        {tickVals.map((v, i) => {
          const y = padT + innerH - (i / yTicks) * innerH;
          return (
            <g key={i}>
              <line x1={padL} x2={w - padR} y1={y} y2={y} stroke={gridColor} strokeWidth="1" strokeDasharray={i === 0 ? "0" : "3 4"} />
              <text x={padL - 8} y={y + 4} fontSize="10" fill={mutedTextColor} textAnchor="end" fontFamily="Inter">
                {v}
              </text>
            </g>
          );
        })}

        {/* X labels */}
        {labels.map((label, i) => {
          if (i % Math.ceil(labels.length / 7) !== 0 && i !== labels.length - 1) return null;
          const x = padL + i * stepX;
          return (
            <text key={i} x={x} y={h - 8} fontSize="10" fill={mutedTextColor} textAnchor="middle" fontFamily="Inter">
              {label}
            </text>
          );
        })}

        {/* Area + line */}
        <path d={area} fill={`url(#${gradId})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Hover overlay – invisible bands for each data point */}
        {points.map(([x, y], i) => (
          <rect
            key={i}
            x={x - stepX / 2}
            y={padT}
            width={stepX}
            height={innerH}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            style={{ cursor: "pointer" }}
          />
        ))}

        {/* Hover marker */}
        {hover != null && (
          <g>
            <line
              x1={points[hover][0]} x2={points[hover][0]}
              y1={padT} y2={padT + innerH}
              stroke={gridColor} strokeWidth="1" strokeDasharray="2 3"
            />
            <circle cx={points[hover][0]} cy={points[hover][1]} r="5" fill={theme.palette.background.paper} stroke={color} strokeWidth="2" />
          </g>
        )}
      </svg>

      {/* Tooltip */}
      {hover != null && (
        <Box
          sx={{
            position: "absolute",
            left: `${((points[hover][0]) / w) * 100}%`,
            top: `${((points[hover][1]) / h) * 100}%`,
            transform: "translate(-50%, -130%)",
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
            borderRadius: 1.5,
            px: 1, py: 0.5,
            boxShadow: "0 4px 12px rgba(15, 23, 42, 0.12)",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          <Typography sx={{ fontSize: 10.5, color: "text.disabled", fontWeight: 600, letterSpacing: 0.3 }}>
            {labels[hover]}
          </Typography>
          <Typography className="tabular" sx={{ fontSize: 13, fontWeight: 700, color: "text.primary" }}>
            {data[hover]} calls
          </Typography>
        </Box>
      )}
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* BarLeaderboard – horizontal bars with avatar + label                 */
/* ------------------------------------------------------------------ */

export function BarLeaderboard({ items, color = "#2563EB" }) {
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      {items.map((item, idx) => {
        const pct = (item.value / max) * 100;
        return (
          <Box key={item.name + idx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
              <Box
                sx={{
                  width: 22, height: 22,
                  borderRadius: 1,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  bgcolor: idx === 0 ? "warning.main" : idx === 1 ? "text.disabled" : "surface.subtle",
                  color: idx <= 1 ? "#fff" : "text.secondary",
                  fontSize: 11, fontWeight: 700,
                }}
              >
                {idx + 1}
              </Box>
              <Avatar sx={{ width: 26, height: 26, bgcolor: "primary.main", fontSize: 11, fontWeight: 700 }}>
                {item.name.charAt(0).toUpperCase()}
              </Avatar>
              <Typography sx={{ flexGrow: 1, fontSize: 13, fontWeight: 600, color: "text.primary" }} noWrap>
                {item.name}
              </Typography>
              <Typography className="tabular" sx={{ fontSize: 12.5, fontWeight: 700, color: "text.primary" }}>
                {item.value}
              </Typography>
            </Box>
            <Box
              sx={{
                ml: "60px",
                height: 6,
                borderRadius: 99,
                bgcolor: "surface.subtle",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 0, bottom: 0, left: 0,
                  width: `${pct}%`,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${color} 0%, ${color}AA 100%)`,
                  transition: "width 0.4s ease",
                }}
              />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
