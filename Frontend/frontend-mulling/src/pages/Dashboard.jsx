import React, { useEffect, useState } from "react";
import GraphView from "./GraphView";
import axios from "axios";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/dashboard`
        );
        setData(response.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        Loading analysis...
      </div>
    );
  }

  // Error state
  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-red-500">
        {error || "No data found"}
      </div>
    );
  }

  // Correct field names from backend
  const {
    summary,
    fraudRings,
    suspiciousAccounts,
    links
  } = data;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="px-8 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          Fraud Investigation Dashboard
        </h1>
        <p className="text-slate-400 mt-1">
          Money Muling Detection System
        </p>
      </div>

      <div className="p-8 space-y-10">
        {/* ================= STATS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Rings" value={summary.total_rings} />
          <StatCard title="Total Accounts" value={summary.total_accounts} />
          <StatCard
            title="Highest Risk"
            value={summary.highest_risk}
            color="text-red-500"
          />
          <StatCard title="Avg Risk" value={summary.avg_risk} />
        </div>

        {/* ================= FRAUD RINGS ================= */}
        <div className="bg-slate-800 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Fraud Rings</h2>

          {fraudRings.length === 0 ? (
            <p className="text-slate-400">No fraud rings detected</p>
          ) : (
            <table className="w-full text-left">
              <thead className="border-b border-slate-700 text-slate-400 text-sm">
                <tr>
                  <th className="py-2">Ring ID</th>
                  <th className="py-2">Pattern</th>
                  <th className="py-2">Members</th>
                  <th className="py-2">Risk</th>
                </tr>
              </thead>
              <tbody>
                {fraudRings.map((ring, index) => (
                  <tr key={index} className="border-b border-slate-700">
                    <td className="py-3">{ring.ring_id}</td>
                    <td>
                      <span className="bg-purple-600 px-3 py-1 rounded text-xs">
                        {ring.pattern_type}
                      </span>
                    </td>
                    <td>{ring.member_accounts.length}</td>
                    <td
                      className={
                        ring.risk_score >= 80
                          ? "text-red-500"
                          : ring.risk_score >= 60
                          ? "text-orange-400"
                          : "text-yellow-400"
                      }
                    >
                      {ring.risk_score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* ================= SUSPICIOUS ACCOUNTS ================= */}
        <div className="bg-slate-800 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Suspicious Accounts
          </h2>

          {suspiciousAccounts.length === 0 ? (
            <p className="text-slate-400">No suspicious accounts</p>
          ) : (
            <div className="space-y-4">
              {suspiciousAccounts.map((account, index) => (
                <div
                  key={index}
                  className="bg-slate-900 p-4 rounded-lg flex justify-between items-center"
                >
                  <div>
                    <div className="font-semibold">
                      {account.accountId}
                    </div>

                    <div className="flex gap-2 mt-1">
                      {account.patterns.map((pattern, i) => (
                        <span
                          key={i}
                          className="bg-blue-600 px-2 py-1 text-xs rounded"
                        >
                          {pattern}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={
                      account.riskScore >= 80
                        ? "text-red-500 text-lg"
                        : account.riskScore >= 60
                        ? "text-orange-400 text-lg"
                        : "text-yellow-400 text-lg"
                    }
                  >
                    {account.riskScore}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ================= GRAPH ================= */}
        <div className="bg-slate-800 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Transaction Network Graph
          </h2>

          <div className="flex justify-center">
            <div className="w-full max-w-5xl h-[500px]">
              <GraphView links={links} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Small reusable component
const StatCard = ({ title, value, color }) => (
  <div className="bg-slate-800 p-6 rounded-xl shadow">
    <h3 className="text-sm text-slate-400">{title}</h3>
    <h2 className={`text-3xl mt-1 font-semibold ${color || ""}`}>
      {value}
    </h2>
  </div>
);

export default Dashboard;