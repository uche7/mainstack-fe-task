"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Icons } from "@/components/ui/Icon";
import { apiService } from "@/services/api";
import { Transaction } from "@/types";
import { format, parseISO } from "date-fns";
import FilterModal, { FilterState } from "./FilterModal";

type TransactionType =
  | "store"
  | "gettipped"
  | "withdrawals"
  | "chargebacks"
  | "cashbacks"
  | "referearn";

const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<
    Transaction[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<FilterState | null>(
    null
  );

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const data = await apiService.getTransactions();
        setTransactions(data);
        setFilteredTransactions(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch transactions"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Apply filters when they change
  useEffect(() => {
    if (currentFilters) {
      const filtered = transactions.filter((transaction) => {
        // Date filtering
        if (currentFilters.startDate && currentFilters.endDate) {
          const transactionDate = new Date(transaction.date);
          if (
            transactionDate < currentFilters.startDate ||
            transactionDate > currentFilters.endDate
          ) {
            return false;
          }
        }

        // Transaction type filtering
        if (currentFilters.transactionTypes.length > 0) {
          const typeMap: Record<string, TransactionType> = {
            deposit: "store",
            withdrawal: "withdrawals",
          };
          const transactionType = typeMap[transaction.type] || "store";
          if (!currentFilters.transactionTypes.includes(transactionType)) {
            return false;
          }
        }

        // Transaction status filtering
        if (currentFilters.transactionStatuses.length > 0) {
          if (
            !currentFilters.transactionStatuses.includes(
              transaction.status as "successful" | "pending" | "failed"
            )
          ) {
            return false;
          }
        }

        return true;
      });
      setFilteredTransactions(filtered);
    } else {
      setFilteredTransactions(transactions);
    }
  }, [transactions, currentFilters]);

  const formatCurrency = (amount: number) => {
    // Show decimal places only if not .00
    const formatted = amount % 1 === 0 ? amount.toString() : amount.toFixed(2);
    return `USD ${formatted}`;
  };

  const formatDate = (dateString: string) => {
    try {
      return format(parseISO(dateString), "MMM dd, yyyy");
    } catch {
      return dateString;
    }
  };

  const getTransactionIcon = (transaction: Transaction) => {
    // Use transaction type (deposit/withdrawal) to determine icon
    if (transaction.type === "withdrawal") {
      return <Icons.ArrowUp size={20} className="text-red-600" />;
    } else {
      // For deposits, show down arrow
      return <Icons.ArrowDown size={20} className="text-green-600" />;
    }
  };

  const handleApplyFilters = (filters: FilterState) => {
    setCurrentFilters(filters);
  };

  const getActiveFilterCount = () => {
    if (!currentFilters) return 0;

    let count = 0;

    // Check if date range is set (not default)
    if (currentFilters.startDate && currentFilters.endDate) {
      const today = new Date();
      const startOfDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      );
      const endOfDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() + 1
      );

      if (
        currentFilters.startDate.getTime() !== startOfDay.getTime() ||
        currentFilters.endDate.getTime() !== endOfDay.getTime()
      ) {
        count++;
      }
    }

    // Check transaction types
    if (currentFilters.transactionTypes.length > 0) {
      count++;
    }

    // Check transaction statuses
    if (currentFilters.transactionStatuses.length > 0) {
      count++;
    }

    return count;
  };

  const handleClearFilters = () => {
    setCurrentFilters(null);
  };

  const handleExport = () => {
    const csvContent = [
      ["Date", "Name", "Type", "Amount", "Status"],
      ...filteredTransactions.map((t) => [
        formatDate(t.date),
        t.metadata?.name || "Unknown",
        t.type,
        formatCurrency(t.amount),
        t.status,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error: {error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex lg:flex-row flex-col gap-4 items-start justify-between">
            <div>
              <h3 className="text-[24px] font-[700] text-[#131316]">
                {filteredTransactions?.length || 0} Transactions
              </h3>
              <p className="text-sm text-gray-500">
                {currentFilters
                  ? "Your transactions for the selected filters"
                  : "Your transactions for All Time"}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                rounded="rounded-full"
                onClick={() => setFilterOpen(!filterOpen)}
                className="bg-[#EFF1F6] flex items-center space-x-2"
              >
                <span>Filter</span>
                {getActiveFilterCount() > 0 && (
                  <span className="bg-[#131316] text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                    {getActiveFilterCount()}
                  </span>
                )}
                <Icons.ChevronDown size={16} />
              </Button>
              <Button
                variant="outline"
                rounded="rounded-full"
                onClick={handleExport}
                className="bg-[#EFF1F6] flex items-center space-x-2"
              >
                <Icons.Download size={16} />
                <span>Export list</span>
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="border-t border-gray-200"></div>
          {!filteredTransactions || filteredTransactions.length === 0 ? (
            <div className="p-8 mt-4">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-full max-w-md flex justify-start ml-18">
                  <Icons.Receipt size={24} className="text-gray-400" />
                </div>
                <div className="text-left max-w-md">
                  <h3 className="text-lg font-bold text-[#131316] mb-2">
                    No matching transaction found
                  </h3>
                  <p className="text-lg text-[#131316] font-bold mb-6">
                    {currentFilters
                      ? "for the selected filter"
                      : "No transactions available"}
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Change your filters to see more results, or add a new
                    product.
                  </p>
                </div>
                {currentFilters && (
                  <div className="w-full max-w-md ml-18 flex justify-start">
                    <Button
                      variant="outline"
                      onClick={handleClearFilters}
                      className="h-12 px-6 text-[14px] rounded-full font-semibold bg-[#EFF1F6]"
                    >
                      Clear Filter
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-0">
              {filteredTransactions?.map((transaction, index) => (
                <div key={index} className="py-6">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "withdrawal"
                          ? "bg-red-100"
                          : "bg-green-100"
                      }`}
                    >
                      {getTransactionIcon(transaction)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {transaction.metadata?.product_name ||
                          `${
                            transaction.type.charAt(0).toUpperCase() +
                            transaction.type.slice(1)
                          } ${
                            transaction.status.charAt(0).toUpperCase() +
                            transaction.status.slice(1)
                          }`}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {transaction.metadata?.name ||
                          transaction.status.charAt(0).toUpperCase() +
                            transaction.status.slice(1)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[16px] font-[700] text-[#131316]">
                        {formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <FilterModal
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={currentFilters || undefined}
      />
    </>
  );
};

export default Transactions;
