"use client";

import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format, parseISO } from "date-fns";
import { apiService } from "@/services/api";

type ChartDataItem = {
  date: string;
  revenue: number;
};

const RevenueChart: React.FC = () => {
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const transactions = await apiService.getTransactions();

        // Create chart data directly from transaction data (only deposits)
        const depositTransactions = transactions.filter(
          (transaction) => transaction.type === "deposit"
        );

        const chartDataFromTransactions = depositTransactions.map(
          (transaction) => {
            const transactionDate = parseISO(transaction.date);
            return {
              date: format(transactionDate, "MMM dd, yyyy"),
              revenue: transaction.amount,
            };
          }
        );

        // Sort by date
        chartDataFromTransactions.sort((a, b) => {
          const dateA = parseISO(a.date);
          const dateB = parseISO(b.date);
          return dateA.getTime() - dateB.getTime();
        });

        setChartData(chartDataFromTransactions);
      } catch (error) {
        console.error("Error fetching chart data:", error);
        setChartData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, []);

  if (loading) {
    return (
      <div className="lg:w-[765px] w-full h-80 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF5403]"></div>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return `USD ${value}`;
  };

  return (
    <div className="lg:w-[765px] w-full h-48 sm:h-72 md:h-80 focus:outline-none focus:ring-0 border-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 10, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            stroke="#666"
            fontSize={5}
            tickLine={false}
            axisLine={false}
            interval={0}
            tick={{ fontSize: 10 }}
            padding={{ left: 30, right: 30 }}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
            formatter={(value: number) => [formatCurrency(value), "Revenue"]}
            labelStyle={{ color: "#374151", fontWeight: "500" }}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#f97316"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, stroke: "#f97316", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
