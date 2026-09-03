"use client";

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";

type Datum = { country: string; revenue: number };

type Props = {
  data: readonly Datum[];
  highlight: string | null;
  animate: boolean;
};

const BASE = "#ef8e73";
const STRONG = "#d4563a";
const DIM = "#e6e3dc";

function barFill(country: string, highlight: string | null) {
  if (!highlight) return BASE;
  return country === highlight ? STRONG : DIM;
}

function formatEuro(value: unknown) {
  return `\u20ac${Math.round(Number(value) / 1000)}K`;
}

export default function RevenueChart({ data, highlight, animate }: Props) {
  const max = Math.max(...data.map((d) => d.revenue)) * 1.18;

  return (
    <ResponsiveContainer width="100%" height={210}>
      <BarChart
        layout="vertical"
        data={data as Datum[]}
        margin={{ top: 4, right: 66, bottom: 4, left: 0 }}
        barCategoryGap={16}
      >
        <XAxis type="number" domain={[0, max]} hide />
        <YAxis
          type="category"
          dataKey="country"
          tickLine={false}
          axisLine={false}
          width={96}
          tick={{ fill: "#4a4d49", fontSize: 13 }}
        />
        <Bar
          dataKey="revenue"
          radius={[0, 3, 3, 0]}
          isAnimationActive={animate}
          animationDuration={900}
          animationEasing="ease-out"
        >
          {data.map((d) => (
            <Cell key={d.country} fill={barFill(d.country, highlight)} />
          ))}
          <LabelList
            dataKey="revenue"
            position="right"
            formatter={formatEuro}
            style={{ fill: "#151615", fontSize: 13, fontWeight: 520 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
