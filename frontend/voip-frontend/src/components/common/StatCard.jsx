import { Card, CardContent, Typography, Box } from "@mui/material";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";

import { Sparkline } from "./charts";

function hexToRgba(hex, alpha) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function StatCard({
  title,
  value,
  icon,
  color = "#2563EB",
  delta,
  deltaLabel = "vs last week",
  trend,
}) {
  const isUp = typeof delta === "number" && delta >= 0;
  const showDelta = typeof delta === "number";

  return (
    <Card sx={{ borderRadius: 2.5, height: "100%", transition: "all 0.15s", "&:hover": { transform: "translateY(-1px)", boxShadow: "0 6px 20px rgba(15, 23, 42, 0.06)" } }}>
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Typography
            sx={{
              fontSize: 11.5,
              fontWeight: 600,
              color: "text.secondary",
              letterSpacing: 0.8,
              textTransform: "uppercase",
            }}
          >
            {title}
          </Typography>

          <Box
            sx={{
              flexShrink: 0,
              width: 36,
              height: 36,
              borderRadius: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: color,
              bgcolor: hexToRgba(color, 0.10),
              "& svg": { fontSize: 18 },
            }}
          >
            {icon}
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mt: 1.5, gap: 2 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              className="tabular"
              sx={{ fontSize: 28, fontWeight: 700, color: "text.primary", lineHeight: 1.1 }}
            >
              {value}
            </Typography>

            {showDelta && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 1 }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.25,
                    px: 0.75, py: 0.25,
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 700,
                    color: isUp ? "success.dark" : "error.dark",
                    bgcolor: isUp ? "tint.success" : "tint.danger",
                  }}
                >
                  {isUp
                    ? <ArrowUpwardRoundedIcon sx={{ fontSize: 12 }} />
                    : <ArrowDownwardRoundedIcon sx={{ fontSize: 12 }} />}
                  {Math.abs(delta)}%
                </Box>
                <Typography sx={{ fontSize: 11.5, color: "text.disabled" }}>
                  {deltaLabel}
                </Typography>
              </Box>
            )}
          </Box>

          {trend && trend.length > 1 && (
            <Box sx={{ flexShrink: 0, opacity: 0.95 }}>
              <Sparkline data={trend} color={color} width={92} height={34} />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default StatCard;
