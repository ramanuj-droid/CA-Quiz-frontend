
"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

import styles from "./UserGrowth.module.scss";

type Period = "6M" | "12M" | "1Y";

interface GrowthData {
  label: string;
  users: number;
}

const GROWTH_DATA: Record<Period, GrowthData[]> = {
  "6M": [
    { label: "Jul", users: 450 },
    { label: "Aug", users: 570 },
    { label: "Sep", users: 660 },
    { label: "Oct", users: 790 },
    { label: "Nov", users: 900 },
    { label: "Dec", users: 1080 },
  ],
  "12M": [
    { label: "Jan", users: 180 },
    { label: "Feb", users: 250 },
    { label: "Mar", users: 310 },
    { label: "Apr", users: 390 },
    { label: "May", users: 470 },
    { label: "Jun", users: 520 },
    { label: "Jul", users: 450 },
    { label: "Aug", users: 570 },
    { label: "Sep", users: 660 },
    { label: "Oct", users: 790 },
    { label: "Nov", users: 900 },
    { label: "Dec", users: 1080 },
  ],
  "1Y": [
    { label: "2022", users: 180 },
    { label: "2023", users: 420 },
    { label: "2024", users: 680 },
    { label: "2025", users: 1080 },
  ],
};

const CHART_WIDTH = 700;
const CHART_HEIGHT = 270;

const PADDING = {
  top: 15,
  right: 15,
  bottom: 35,
  left: 55,
};

const MAX_USERS = 1250;
const Y_TICKS = [0, 250, 500, 750, 1000, 1250];

export default function UserGrowth() {
  const [period, setPeriod] = useState<Period>("6M");

  const data = GROWTH_DATA[period];

  const chart = useMemo(() => {
    const innerWidth =
      CHART_WIDTH - PADDING.left - PADDING.right;

    const innerHeight =
      CHART_HEIGHT - PADDING.top - PADDING.bottom;

    const points = data.map((item, index) => {
      const x =
        PADDING.left +
        (index / Math.max(data.length - 1, 1)) * innerWidth;

      const y =
        PADDING.top +
        innerHeight -
        (item.users / MAX_USERS) * innerHeight;

      return { x, y, ...item };
    });

    const linePath = points
      .map((point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
      )
      .join(" ");

    const areaPath = [
      linePath,
      `L ${points[points.length - 1].x} ${
        CHART_HEIGHT - PADDING.bottom
      }`,
      `L ${points[0].x} ${CHART_HEIGHT - PADDING.bottom}`,
      "Z",
    ].join(" ");

    return {
      points,
      linePath,
      areaPath,
      innerHeight,
    };
  }, [data]);

  const latestUsers = data[data.length - 1].users;

  return (
    <section className={styles.growthCard}>
      {/* Header */}
      <div className={styles.growthHeader}>
        <div>
          <h2>User Growth</h2>
          <p>Total registered users over time.</p>
        </div>

        <div className={styles.periodSelector}>
          <select
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value as Period)
            }
            aria-label="Select user growth period"
          >
            <option value="6M">Last 6 Months</option>
            <option value="12M">Last 12 Months</option>
            <option value="1Y">Yearly</option>
          </select>

          <ChevronDown size={17} />
        </div>
      </div>

      {/* Chart */}
      <div className={styles.chartContainer}>
        <svg
          className={styles.chart}
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          role="img"
          aria-label={`User growth chart. Latest displayed count: ${latestUsers} users.`}
        >
          <defs>
            <linearGradient
              id="userGrowthGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#9137ed"
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor="#9137ed"
                stopOpacity="0.02"
              />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines */}
          {Y_TICKS.map((tick) => {
            const y =
              PADDING.top +
              chart.innerHeight -
              (tick / MAX_USERS) * chart.innerHeight;

            return (
              <g key={tick}>
                <line
                  x1={PADDING.left}
                  y1={y}
                  x2={CHART_WIDTH - PADDING.right}
                  y2={y}
                  className={styles.gridLine}
                />

                <text
                  x={PADDING.left - 12}
                  y={y + 5}
                  textAnchor="end"
                  className={styles.axisLabel}
                >
                  {tick.toLocaleString("en-IN")}
                </text>
              </g>
            );
          })}

          {/* Area */}
          <path
            d={chart.areaPath}
            fill="url(#userGrowthGradient)"
          />

          {/* Growth Line */}
          <path
            d={chart.linePath}
            className={styles.growthLine}
          />

          {/* Data Points and Month Labels */}
          {chart.points.map((point) => (
            <g key={point.label}>
              <circle
                cx={point.x}
                cy={point.y}
                r="5.5"
                className={styles.dataPoint}
              />

              <text
                x={point.x}
                y={CHART_HEIGHT - 7}
                textAnchor="middle"
                className={styles.monthLabel}
              >
                {point.label}
              </text>

              <title>
                {point.label}: {point.users.toLocaleString("en-IN")} users
              </title>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
