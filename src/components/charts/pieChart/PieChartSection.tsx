import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { Card } from "../../card/Card";
import styles from "./PieChartSection.module.scss";

const data = [
  { name: "Completed", value: 410 },
  { name: "In Progress", value: 560 },
  { name: "Planning", value: 600 },
  { name: "Stalled", value: 820 },
];

const COLORS = ["#228B22", "#6A8EAE", "#F2E390", "#F47C6A"];

export const PieChartSection = () => {
  return (
    <Card className={styles.sectionInner}>
      <p>Statistics</p>
      <h3>Monthly activity</h3>
      <ResponsiveContainer width="100%" height={500}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ value }) => `${value}`}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              ></Cell>
            ))}
          </Pie>
          <Tooltip />
          <Legend layout="vertical" iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};
