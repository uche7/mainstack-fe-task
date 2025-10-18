"use client";

import React, { useState, useEffect, useRef } from "react";
import { Icons } from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import {
  format,
  subDays,
  startOfDay,
  endOfDay,
  startOfMonth,
  subMonths,
} from "date-fns";

export interface FilterState {
  dateRange: DateRange;
  startDate: Date | null;
  endDate: Date | null;
  transactionTypes: TransactionType[];
  transactionStatuses: TransactionStatus[];
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters?: (filters: FilterState) => void;
  initialFilters?: FilterState;
}

type DateRange = "today" | "last7days" | "thismonth" | "last3months";
type TransactionType =
  | "store"
  | "gettipped"
  | "withdrawals"
  | "chargebacks"
  | "cashbacks"
  | "referearn";
type TransactionStatus = "successful" | "pending" | "failed";

const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  onApplyFilters,
  initialFilters,
}) => {
  const [selectedDateRange, setSelectedDateRange] =
    useState<DateRange>("today");
  const [selectedTransactionTypes, setSelectedTransactionTypes] = useState<
    TransactionType[]
  >(["store"]);
  const [selectedTransactionStatuses, setSelectedTransactionStatuses] =
    useState<TransactionStatus[]>(["successful", "pending", "failed"]);
  const [showTransactionTypeDropdown, setShowTransactionTypeDropdown] =
    useState(false);
  const [showTransactionStatusDropdown, setShowTransactionStatusDropdown] =
    useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const [calendarDate, setCalendarDate] = useState<Date>(new Date());
  const [selectedDateInput, setSelectedDateInput] = useState<"start" | "end">(
    "start"
  );
  const [hasChanges, setHasChanges] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  // Initialize filters
  useEffect(() => {
    if (initialFilters) {
      setSelectedDateRange(initialFilters.dateRange);
      setSelectedTransactionTypes(initialFilters.transactionTypes);
      setSelectedTransactionStatuses(initialFilters.transactionStatuses);
      setStartDate(initialFilters.startDate);
      setEndDate(initialFilters.endDate);
      setCalendarDate(initialFilters.startDate || new Date());
    }
    // Reset changes tracking when modal opens
    setHasChanges(false);
  }, [initialFilters, isOpen]);

  // Initialize default date range on mount
  useEffect(() => {
    if (!initialFilters) {
      // Initialize with "today" date range
      const today = new Date();
      setStartDate(startOfDay(today));
      setEndDate(endOfDay(today));
      setCalendarDate(today);
    }
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setShowTransactionTypeDropdown(false);
        setShowTransactionStatusDropdown(false);
        setShowDatePicker(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const dateRangeOptions = [
    { key: "today", label: "Today", width: "70px" },
    { key: "last7days", label: "Last 7 days", width: "98px" },
    { key: "thismonth", label: "This month", width: "99px" },
    { key: "last3months", label: "Last 3 months", width: "116px" },
  ];

  const transactionTypes = [
    { key: "store", label: "Store Transactions" },
    { key: "gettipped", label: "Get Tipped" },
    { key: "withdrawals", label: "Withdrawals" },
    { key: "chargebacks", label: "Chargebacks" },
    { key: "cashbacks", label: "Cashbacks" },
    { key: "referearn", label: "Refer & Earn" },
  ];

  const transactionStatuses = [
    { key: "successful", label: "Successful" },
    { key: "pending", label: "Pending" },
    { key: "failed", label: "Failed" },
  ];

  const handleTransactionTypeToggle = (type: TransactionType) => {
    setSelectedTransactionTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setHasChanges(true);
  };

  const handleTransactionStatusToggle = (status: TransactionStatus) => {
    setSelectedTransactionStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
    setHasChanges(true);
  };

  const handleDateRangeChange = (range: DateRange) => {
    setSelectedDateRange(range);
    setHasChanges(true);
    const today = new Date();

    switch (range) {
      case "today":
        setStartDate(startOfDay(today));
        setEndDate(endOfDay(today));
        setCalendarDate(today);
        break;
      case "last7days":
        setStartDate(startOfDay(subDays(today, 6)));
        setEndDate(endOfDay(today));
        setCalendarDate(today);
        break;
      case "thismonth":
        setStartDate(startOfMonth(today));
        setEndDate(endOfDay(today));
        setCalendarDate(today);
        break;
      case "last3months":
        setStartDate(startOfMonth(subMonths(today, 2)));
        setEndDate(endOfDay(today));
        setCalendarDate(today);
        break;
    }
  };

  const handleClear = () => {
    setSelectedDateRange("today");
    setSelectedTransactionTypes(["store"]);
    setSelectedTransactionStatuses(["successful", "pending", "failed"]);
    const today = new Date();
    setStartDate(startOfDay(today));
    setEndDate(endOfDay(today));
    setCalendarDate(today);
    setHasChanges(false);
  };

  const handleApply = () => {
    const filters: FilterState = {
      dateRange: selectedDateRange,
      startDate,
      endDate,
      transactionTypes: selectedTransactionTypes,
      transactionStatuses: selectedTransactionStatuses,
    };

    if (onApplyFilters) {
      onApplyFilters(filters);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop with blur effect */}
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      
      {/* Modal */}
      <div
        ref={modalRef}
        className="absolute right-4 top-4 bottom-4 w-[456px] bg-white rounded-[20px] shadow-[0px_16px_32px_rgba(219,222,229,0.1),0px_12px_24px_rgba(219,222,230,0.1),0px_8px_16px_4px_rgba(188,196,204,0.1)]"
      >
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[24px] font-bold text-[#131316] leading-[32px] tracking-[-0.4px]">
              Filter
            </h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            >
              <Icons.Close size={16} className="text-gray-500" />
            </button>
          </div>

          {/* Date Range Pills */}
          <div className="mb-6">
            <div className="flex gap-3">
              {dateRangeOptions.map((option) => (
                <button
                  key={option.key}
                  onClick={() => handleDateRangeChange(option.key as DateRange)}
                  className={`flex-1 h-9 py-[10px] rounded-[100px] text-[10px] font-semibold leading-[16px] tracking-[-0.4px] transition-colors cursor-pointer ${
                    selectedDateRange === option.key
                      ? "bg-[#131316] text-white"
                      : "bg-white border border-[#EFF1F6] text-[#131316] hover:bg-gray-50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Date Range Section */}
          <div className="mb-6 relative z-10">
            <label className="block text-[14px] font-semibold text-[#131316] mb-3">
              Date Range
            </label>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={startDate ? format(startDate, "dd MMM yyyy") : ""}
                  readOnly
                  onClick={() => {
                    setSelectedDateInput("start");
                    setShowDatePicker(!showDatePicker);
                  }}
                  className="w-full h-10 px-3 bg-[#F8F8F8] border border-[#EFF1F6] rounded-[12px] text-[14px] leading-[22px] text-[#131316] cursor-pointer"
                />
                <Icons.ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
              </div>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={endDate ? format(endDate, "dd MMM yyyy") : ""}
                  readOnly
                  onClick={() => {
                    setSelectedDateInput("end");
                    setShowDatePicker(!showDatePicker);
                  }}
                  className="w-full h-10 px-3 bg-[#F8F8F8] border border-[#EFF1F6] rounded-[12px] text-[14px] leading-[22px] text-[#131316] cursor-pointer"
                />
                <Icons.ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
            </div>
            </div>

            {/* Calendar View */}
            {showDatePicker && (
              <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white border border-[#EFF1F6] rounded-[12px] shadow-lg z-50">
                <div className="flex items-center justify-between mb-4">
                  <button
                    className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full"
                    onClick={() => setCalendarDate(subMonths(calendarDate, 1))}
                  >
                    <Icons.ChevronDown
                      size={16}
                      className="text-gray-400 rotate-90"
                    />
                  </button>
                  <div className="flex items-center gap-2">
                    <select
                      value={calendarDate.getMonth()}
                      onChange={(e) => {
                        const newMonth = parseInt(e.target.value);
                        setCalendarDate(
                          new Date(calendarDate.getFullYear(), newMonth, 1)
                        );
                      }}
                      className="text-[16px] font-semibold text-[#131316] bg-transparent border-none outline-none cursor-pointer appearance-none focus:ring-0"
                    >
                      <option value={0}>January</option>
                      <option value={1}>February</option>
                      <option value={2}>March</option>
                      <option value={3}>April</option>
                      <option value={4}>May</option>
                      <option value={5}>June</option>
                      <option value={6}>July</option>
                      <option value={7}>August</option>
                      <option value={8}>September</option>
                      <option value={9}>October</option>
                      <option value={10}>November</option>
                      <option value={11}>December</option>
                    </select>
                    <select
                      value={calendarDate.getFullYear()}
                      onChange={(e) => {
                        const newYear = parseInt(e.target.value);
                        setCalendarDate(
                          new Date(newYear, calendarDate.getMonth(), 1)
                        );
                      }}
                      className="text-[16px] font-semibold text-[#131316] bg-transparent border-none outline-none cursor-pointer appearance-none focus:ring-0"
                    >
                      {Array.from({ length: 50 }, (_, i) => {
                        const year = new Date().getFullYear() - 25 + i;
                        return (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                  <button
                    className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full"
                    onClick={() => setCalendarDate(subMonths(calendarDate, -1))}
                  >
                    <Icons.ChevronDown
                      size={16}
                      className="text-gray-400 -rotate-90"
                    />
                  </button>
                </div>

                {/* Days of week */}
                <div className="grid grid-cols-7 gap-1 mb-3">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day) => (
                      <div
                        key={day}
                        className="text-[12px] font-medium text-gray-500 text-center py-2"
                      >
                        {day}
                      </div>
                    )
                  )}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                  {/* Get first day of month and calculate empty cells */}
                  {(() => {
                    const firstDay = new Date(
                      calendarDate.getFullYear(),
                      calendarDate.getMonth(),
                      1
                    );
                    const lastDay = new Date(
                      calendarDate.getFullYear(),
                      calendarDate.getMonth() + 1,
                      0
                    );
                    const daysInMonth = lastDay.getDate();
                    const startDay = (firstDay.getDay() + 6) % 7; // Convert Sunday=0 to Monday=0

                    const emptyCells = Array.from(
                      { length: startDay },
                      (_, i) => <div key={`empty-${i}`} className="h-8"></div>
                    );

                    const daysInMonthArray = Array.from(
                      { length: daysInMonth },
                      (_, i) => {
                        const day = i + 1;
                        const dayDate = new Date(
                          calendarDate.getFullYear(),
                          calendarDate.getMonth(),
                          day
                        );
                        const isSelected =
                          selectedDateInput === "start"
                            ? startDate &&
                              dayDate.getDate() === startDate.getDate() &&
                              dayDate.getMonth() === startDate.getMonth() &&
                              dayDate.getFullYear() === startDate.getFullYear()
                            : endDate &&
                              dayDate.getDate() === endDate.getDate() &&
                              dayDate.getMonth() === endDate.getMonth() &&
                              dayDate.getFullYear() === endDate.getFullYear();

                        return (
                          <button
                            key={day}
                            className={`h-8 w-8 flex items-center justify-center text-[14px] font-medium rounded-full transition-colors ${
                              isSelected
                                ? "bg-[#131316] text-white"
                                : "text-[#131316] hover:bg-gray-100"
                            }`}
                            onClick={() => {
                              if (selectedDateInput === "start") {
                                setStartDate(dayDate);
                              } else {
                                setEndDate(dayDate);
                              }
                              setHasChanges(true);
                              setShowDatePicker(false);
                            }}
                          >
                            {day}
                          </button>
                        );
                      }
                    );

                    return [...emptyCells, ...daysInMonthArray];
                  })()}
                </div>
              </div>
            )}
          </div>

          {/* Transaction Type */}
          <div className="mb-6">
            <label className="block text-[14px] font-semibold text-[#131316] mb-3">
              Transaction Type
            </label>
            <div className="relative">
              <button
                onClick={() =>
                  setShowTransactionTypeDropdown(!showTransactionTypeDropdown)
                }
                className="w-full h-10 px-3 bg-[#F8F8F8] border border-[#EFF1F6] rounded-[12px] text-[14px] leading-[22px] text-[#131316] flex items-center justify-between cursor-pointer"
              >
                <span className="truncate">
                  {selectedTransactionTypes.length === 1
                    ? transactionTypes.find(
                        (t) => t.key === selectedTransactionTypes[0]
                      )?.label
                    : selectedTransactionTypes
                        .map(
                          (type) =>
                            transactionTypes.find((t) => t.key === type)?.label
                        )
                        .join(", ")}
                </span>
                <Icons.ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform ${
                    showTransactionTypeDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showTransactionTypeDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#EFF1F6] rounded-[12px] shadow-lg z-20">
                  {transactionTypes.map((type) => (
                    <label
                      key={type.key}
                      className="flex items-center gap-3 px-3 py-3 hover:bg-gray-50 cursor-pointer first:rounded-t-[12px] last:rounded-b-[12px]"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTransactionTypeToggle(
                          type.key as TransactionType
                        );
                      }}
                    >
                      <div
                        className={`w-4 h-4 border border-[#131316] rounded-sm flex items-center justify-center ${
                          selectedTransactionTypes.includes(
                            type.key as TransactionType
                          )
                            ? "bg-[#131316]"
                            : "bg-white"
                        }`}
                      >
                        {selectedTransactionTypes.includes(
                          type.key as TransactionType
                        ) && (
                          <span className="text-white text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>
                      <span className="text-[14px] text-[#131316]">
                        {type.label}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Transaction Status */}
          <div className="mb-8">
            <label className="block text-[14px] font-semibold text-[#131316] mb-3">
              Transaction Status
            </label>
            <div className="relative">
              <button
                onClick={() =>
                  setShowTransactionStatusDropdown(
                    !showTransactionStatusDropdown
                  )
                }
                className="w-full h-10 px-3 bg-[#F8F8F8] border border-[#EFF1F6] rounded-[12px] text-[14px] leading-[22px] text-[#131316] flex items-center justify-between cursor-pointer"
              >
                <span className="truncate">
                  {selectedTransactionStatuses.length ===
                  transactionStatuses.length
                    ? "Successful, Pending, Failed"
                    : selectedTransactionStatuses
                        .map(
                          (status) =>
                            transactionStatuses.find((s) => s.key === status)
                              ?.label
                        )
                        .join(", ")}
                </span>
                <Icons.ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform ${
                    showTransactionStatusDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showTransactionStatusDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#EFF1F6] rounded-[12px] shadow-lg z-20">
                  {transactionStatuses.map((status) => (
                    <label
                      key={status.key}
                      className="flex items-center gap-3 px-3 py-3 hover:bg-gray-50 cursor-pointer first:rounded-t-[12px] last:rounded-b-[12px]"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTransactionStatusToggle(
                          status.key as TransactionStatus
                        );
                      }}
                    >
                      <div
                        className={`w-4 h-4 border border-[#131316] rounded-sm flex items-center justify-center ${
                          selectedTransactionStatuses.includes(
                            status.key as TransactionStatus
                          )
                            ? "bg-[#131316]"
                            : "bg-white"
                        }`}
                      >
                        {selectedTransactionStatuses.includes(
                          status.key as TransactionStatus
                        ) && (
                          <span className="text-white text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>
                      <span className="text-[14px] text-[#131316]">
                        {status.label}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-auto">
            <Button
              rounded="full"
              variant="outline"
              onClick={handleClear}
              className="flex-1 h-12 px-6 text-[14px] rounded-full font-semibold border border-[#EFF1F6]"
            >
              Clear
            </Button>
            <Button
              rounded="full"
              onClick={handleApply}
              disabled={!hasChanges}
              className={`flex-1 h-12 px-6 rounded-full text-[14px] font-semibold ${
                hasChanges
                  ? "bg-[#131316] text-white"
                  : "bg-[#131316] text-white opacity-50 cursor-not-allowed"
              }`}
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
