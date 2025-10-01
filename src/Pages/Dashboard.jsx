import React from "react";
import { Card, CardContent } from "../components/Card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Helmet Compliance", value: 85 },
  { name: "Missed PPE", value: 15 },
];

const COLORS = ["#4CAF50", "#F44336"];

const Dashboard = () => {
  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Total Workers</h2>
            <p className="text-3xl font-bold">250</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Hazards Reported</h2>
            <p className="text-3xl font-bold">42</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Daily Safety Score</h2>
            <p className="text-3xl font-bold text-green-600">92%</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart Section */}
      <div className="w-full h-64 bg-white rounded-xl shadow p-4">
        <h2 className="text-lg font-semibold mb-2">PPE Compliance</h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
