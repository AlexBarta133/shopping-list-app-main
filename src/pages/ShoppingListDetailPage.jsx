import { useParams, Link } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const mockData = [
  { name: "Done", value: 6 },
  { name: "Remaining", value: 4 },
];

const COLORS = ["#22c55e", "#ef4444"];

export default function ShoppingListDetailPage({ t }) {
  const { id } = useParams();

  return (
    <main className="page">

      <Link to="/lists">← {t.open}</Link>

      <h1>List detail</h1>
      <p>ID: {id}</p>

      {/* 📊 CHART */}
      <div style={{ marginTop: 30 }}>
        <h3>Progress</h3>

        <PieChart width={300} height={300}>
          <Pie
            data={mockData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {mockData.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </div>

    </main>
  );
}