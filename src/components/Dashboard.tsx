"use client";

import React, { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import { Icons } from "@/components/ui/Icon";
import { apiService } from "@/services/api";
import { Wallet, User } from "@/types";
import RevenueChart from "./RevenueChart";

const Dashboard: React.FC = () => {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [walletData, userData] = await Promise.all([
          apiService.getWallet(),
          apiService.getUser(),
        ]);
        setWallet(walletData);
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  if (!wallet || !user) {
    return null;
  }

  const formatCurrency = (amount: number) => {
    return `USD ${amount.toFixed(2)}`;
  };

  const metrics = [
    {
      label: "Ledger Balance",
      value: formatCurrency(wallet.ledger_balance),
      icon: Icons.Info,
    },
    {
      label: "Total Payout",
      value: formatCurrency(wallet.total_payout),
      icon: Icons.Info,
    },
    {
      label: "Total Revenue",
      value: formatCurrency(wallet.total_revenue),
      icon: Icons.Info,
    },
    {
      label: "Pending Payout",
      value: formatCurrency(wallet.pending_payout),
      icon: Icons.Info,
    },
  ];

  return (
    <div>
      {/* Left Sidebar */}
      <div className="hidden lg:block fixed left-4 top-1/2 transform -translate-y-1/2 z-10 rounded-full bg-white p-2 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col space-y-4">
          {/* Link in Bio Icon */}
          <div className="group relative">
            <div className="flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-200">
              <Icons.LinkInMyBio
                size={20}
                className="transition-all grayscale hover:grayscale-0 duration-200"
              />
            </div>
            {/* Tooltip */}
            <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              Link in Bio
              <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-black"></div>
            </div>
          </div>

          {/* Other Icons */}
          <div className="group relative">
            <div className="rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-200">
              <Icons.Store
                size={20}
                className="transition-all grayscale hover:grayscale-0 duration-200"
              />
            </div>
            {/* Tooltip */}
            <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              Store
              <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-black"></div>
            </div>
          </div>

          <div className="group relative">
            <div className="flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-200">
              <Icons.MediaKit
                size={20}
                className="transition-all grayscale hover:grayscale-0 duration-200"
              />
            </div>
            {/* Tooltip */}
            <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              Media Kit
              <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-black"></div>
            </div>
          </div>

          <div className="group relative">
            <div className="flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-200">
              <Icons.Invoice
                size={20}
                className="transition-all grayscale hover:grayscale-0 duration-200"
              />
            </div>
            {/* Tooltip */}
            <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-black text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              Invoicing
              <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-black"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-16 sm:pt-20 md:pt-[82px]">
        {/* Main Dashboard Content */}
        <div className="flex lg:flex-row flex-col gap-16 items-start w-full">
          {/* Left Column - Available Balance and Revenue Chart */}
          <div className="w-full">
            {/* Available Balance Section */}
            <div className="mb-4 sm:mb-6">
              <p className="text-sm text-gray-500 mb-2">Available Balance</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-[64px]">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {formatCurrency(wallet.balance)}
                </h2>
                <Button
                  rounded="rounded-full"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Withdraw
                </Button>
              </div>
            </div>

            {/* Revenue Chart */}
            <RevenueChart />
          </div>

          {/* Right Column - Metrics */}
          <div className="w-full">
            <div className="space-y-3 sm:space-y-8">
              {metrics.map((metric, index) => {
                const IconComponent = metric.icon;
                return (
                  <div
                    key={index}
                    className="relative flex items-start justify-between"
                  >
                    <div>
                      <p className="font-[500] text-sm text-[#56616B] mb-2 leading-[16px]">
                        {metric.label}
                      </p>
                      <p className="text-base sm:text-[28px] font-[700] text-[#131316] leading-[38px]">
                        {metric.value}
                      </p>
                    </div>
                    <IconComponent
                      size={16}
                      className="text-gray-400 lg:absolute lg:right-[100px]"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
