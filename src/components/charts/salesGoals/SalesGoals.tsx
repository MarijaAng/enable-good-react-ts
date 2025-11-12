import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styles from "./SalesGoals.module.scss";

const data = [
  { name: "1-10 Aug", value: 20 },
  { name: "11-20 Aug", value: 50 },
  { name: "21-30 Aug", value: 75 },
];

export const SalesGoals = () => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <p className={styles.title}>Statistics</p>
          <h3 className={styles.subtitle}>Sales goal</h3>
        </div>
        <button className={styles.button}>Month</button>
      </div>

      <p className={styles.percent}>75%</p>

      <ResponsiveContainer width="100%" height={150}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4CAF50" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#4CAF50" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#4CAF50"
            fillOpacity={1}
            fill="url(#colorSales)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
