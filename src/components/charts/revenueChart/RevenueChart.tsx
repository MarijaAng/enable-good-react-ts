import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import styles from "./RevenueChart.module.scss";

const data = [
  { name: "JAN", value: 1200 },
  { name: "FEB", value: 900 },
  { name: "MAR", value: 1600 },
  { name: "APR", value: 1400 },
  { name: "MAY", value: 2000 },
  { name: "JUN", value: 1800 },
  { name: "JUL", value: 2200 },
  { name: "AUG", value: 1300 },
];

export const RevenueChart = () => {
  return (
    <div className={styles.chartWrapper}>
      <div className={styles.header}>
        <h3>Revenue 2025</h3>
        <p>
          <b>$12.7k</b> 1.3% vs last year
        </p>
      </div>

      <div className={styles.chartContainer}>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#007f67"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
