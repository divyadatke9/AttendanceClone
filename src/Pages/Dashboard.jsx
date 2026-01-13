import Sidebar from "../Component/Sidebar";
import LeaveDonutChart from "../Component/DashboardChartCard/LeaveDountChart";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

import {
  CheckCircle, Clock, AlertTriangle, ArrowRight
} from "lucide-react";

export default function DashboardLayout({ role = "User" }) {

  // ========= SAMPLE DATA =========
  const leaveTrend = [
    { month: "Jan", leaves: 2 },
    { month: "Feb", leaves: 3 },
    { month: "Mar", leaves: 1 },
    { month: "Apr", leaves: 4 },
    { month: "May", leaves: 2 },
  ];

  const leaveSplit = [
    { name: "Approved", value: 12 },
    { name: "Pending", value: 4 },
    { name: "Rejected", value: 2 },
  ];

  const COLORS = ["#34D399", "#FACC15", "#F87171"];


  return (
    <div className="flex h-screen min-h-screen">

      {/* -------- SIDEBAR (same height as dashboard) -------- */}
      <Sidebar role={role} />


      {/* -------- DASHBOARD -------- */}
      <main className="
        flex-1
        overflow-y-auto
        bg-gray-100
        p-4 md:p-6
        animate-fade-in
      ">

        <h1 className="text-2xl font-semibold tracking-wide text-gray-800">
          Leave Analytics Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Real-time leave performance summary
        </p>


        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

          {/* APPROVED CARD */}
          <div className="
            bg-white/20 border border-white/40
            rounded-2xl p-4 backdrop-blur-md
            shadow-xl
            bg-gradient-to-b from-[#01275A]/70 to-[#007649]/60
            text-white
            hover:-translate-y-[4px]
            transition-all duration-300
            animate-slide-up
          ">
            <div className="flex justify-between">
              <p className="font-medium tracking-wide">Approved</p>
              <CheckCircle size={22} />
            </div>

            <h2 className="text-3xl font-semibold mt-2">12</h2>

            {/* animated progress bar */}
            <div className="w-full bg-white/20 h-2 rounded-full mt-2">
              <div
                className="h-2 rounded-full bg-green-300 animate-grow"
                style={{ "--w": "75%" }}
              />
            </div>
          </div>

          {/* PENDING CARD */}
          <div className="
            bg-white/20 border border-white/40
            rounded-2xl p-4 backdrop-blur-md
            shadow-xl
            bg-gradient-to-b from-[#01275A]/70 to-[#007649]/60
            text-white
            hover:-translate-y-[4px]
            transition-all duration-300
            animate-slide-up
          ">
            <div className="flex justify-between">
              <p className="font-medium tracking-wide">Pending</p>
              <Clock size={22} />
            </div>

            <h2 className="text-3xl font-semibold mt-2">04</h2>

            <div className="w-full bg-white/20 h-2 rounded-full mt-2">
              <div
                className="h-2 rounded-full bg-yellow-300 animate-grow"
                style={{ "--w": "40%" }}
              />
            </div>
          </div>

          {/* REJECTED CARD */}
          <div className="
            bg-white/20 border border-white/40
            rounded-2xl p-4 backdrop-blur-md
            shadow-xl
            bg-gradient-to-b from-[#01275A]/70 to-[#007649]/60
            text-white
            hover:-translate-y-[4px]
            transition-all duration-300
            animate-slide-up
          ">
            <div className="flex justify-between">
              <p className="font-medium tracking-wide">Rejected</p>
              <AlertTriangle size={22} />
            </div>

            <h2 className="text-3xl font-semibold mt-2">02</h2>

            <div className="w-full bg-white/20 h-2 rounded-full mt-2">
              <div
                className="h-2 rounded-full bg-red-300 animate-grow"
                style={{ "--w": "20%" }}
              />
            </div>
          </div>
        </div>


        {/* ================= CHARTS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">

          {/* LINE CHART */}
          <div className="
            lg:col-span-2
            bg-white/20 border border-white/40
            rounded-2xl p-4 backdrop-blur-md
            shadow-xl
            bg-gradient-to-b from-[#01275A]/70 to-[#007649]/60
            text-white
            animate-slide-up
          ">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Leave Usage Trend</h2>
              <ArrowRight />
            </div>

            <div className="h-64 mt-2">
              <ResponsiveContainer>
                <LineChart data={leaveTrend}>
                  <CartesianGrid stroke="rgba(255,255,255,.2)" />
                  <XAxis dataKey="month" stroke="#fff" />
                  <YAxis stroke="#fff" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="leaves"
                    stroke="#FACC15"
                    strokeWidth={3}
                    dot={false}
                    animationDuration={1200}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>


          {/* DONUT CHART */}
          <div className="
            bg-white/20 border border-white/40
            rounded-2xl p-4 backdrop-blur-md
            shadow-xl
            bg-gradient-to-b from-[#01275A]/70 to-[#007649]/60
            text-white
            animate-slide-up
          ">
            <h2 className="text-lg font-semibold">
              Leave Status Breakdown
            </h2>

            <div className="h-60 mt-2">
              <LeaveDonutChart data={leaveSplit} />
            </div>
          </div>
        </div>


        {/* ================= SKELETON SHIMMER ================= */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="
            h-24 rounded-2xl bg-white/10 border border-white/30
            animate-shimmer
          " />

          <div className="
            h-24 rounded-2xl bg-white/10 border border-white/30
            animate-shimmer
          " />

        </div>

      </main>
    </div>
  );
}