"use client";

import Navbar from "../components/Navbar";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 2780 },
  { month: "May", sales: 1890 },
  { month: "Jun", sales: 6390 },
];

const categoryData = [
  { name: "Luxury", value: 40 },
  { name: "Sports", value: 25 },
  { name: "Classic", value: 20 },
  { name: "Limited", value: 15 },
];

const revenueData = [
  { day: "Mon", revenue: 2400 },
  { day: "Tue", revenue: 1398 },
  { day: "Wed", revenue: 9800 },
  { day: "Thu", revenue: 3908 },
  { day: "Fri", revenue: 4800 },
  { day: "Sat", revenue: 3800 },
];

const COLORS = ["#ffd700", "#555"];

export default function ChartsPage() {
  return (
    <>
      <Navbar />

      <div className="charts-page">
        <h1 className="charts-title">Chronova Analytics Dashboard</h1>

        {/* SALES CHART */}
        <div className="chart-card">
          <h2>Monthly Sales</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar dataKey="sales" fill="#ffd700" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* REVENUE CHART */}
        <div className="chart-card">
          <h2>Weekly Revenue</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#ffd700"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PRODUCT CATEGORY PIE CHART */}
        <div className="chart-card">
          <h2>Product Categories</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
