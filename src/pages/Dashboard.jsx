import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import AdminPanel from "../components/AdminPanel";

const Dashboard = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const data = [
      { name: "Jan", sales: 120 },
      { name: "Feb", sales: 180 },
      { name: "Mar", sales: 260 },
      { name: "Apr", sales: 210 },
    ];
    setStats(data);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">📊 Sales Overview</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={stats}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#12a4ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <AdminPanel />
    </div>
  );
};

export default Dashboard;
