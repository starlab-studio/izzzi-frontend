"use client";

import * as React from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar as CalendarIcon, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DatePickerProps {
  selectedDate?: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  label?: string;
  minDate?: Date | null;
  maxDate?: Date | null;
  isClearable?: boolean;
  readOnly?: boolean;
  className?: string;
  name?: string;
  onBlur?: () => void;
  onFocus?: () => void;
  error?: boolean;
}

const getMonthName = (date: Date): string => {
  const months = [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ];
  return months[date.getMonth()];
};

const getStartOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

const getStartOfWeek = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
};

const addMonths = (date: Date, months: number): Date => {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
};

const addDays = (date: Date, days: number): Date => {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
};

const isSameDay = (date1: Date, date2: Date): boolean =>
  date1.getDate() === date2.getDate() &&
  date1.getMonth() === date2.getMonth() &&
  date1.getFullYear() === date2.getFullYear();

const isSameMonth = (date1: Date, date2: Date): boolean =>
  date1.getMonth() === date2.getMonth() &&
  date1.getFullYear() === date2.getFullYear();

export function DatePicker({
  selectedDate,
  onChange,
  placeholder = "JJ/MM/AAAA",
  label,
  minDate,
  maxDate,
  isClearable = false,
  readOnly = false,
  className,
  name,
  onBlur,
  onFocus,
  error = false,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [currentMonth, setCurrentMonth] = React.useState(() => 
    selectedDate ? new Date(selectedDate) : new Date()
  );
  const containerRef = React.useRef<HTMLDivElement>(null);

  const today = React.useMemo(() => new Date(), []);

  // Close calendar when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  const isDateDisabled = (date: Date): boolean => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const handleDateSelect = (date: Date) => {
    if (isDateDisabled(date)) return;
    onChange(date);
    setIsOpen(false);
    onBlur?.();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
  };

  const prevMonth = () => setCurrentMonth(addMonths(currentMonth, -1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const calendarDays = React.useMemo(() => {
    const monthStart = getStartOfMonth(currentMonth);
    const calendarStart = getStartOfWeek(new Date(monthStart));
    const days: Date[] = [];
    let currentDate = new Date(calendarStart);

    for (let i = 0; i < 42; i += 1) {
      days.push(new Date(currentDate));
      currentDate = addDays(currentDate, 1);
    }

    return days.map((day, index) => {
      const isSelected = selectedDate && isSameDay(day, selectedDate);
      const isToday = isSameDay(day, today);
      const isOutsideMonth = !isSameMonth(day, currentMonth);
      const isDisabled = isDateDisabled(day);

      return (
        <button
          key={index}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isDisabled) {
              handleDateSelect(day);
            }
          }}
          disabled={isDisabled}
          className={cn(
            "w-8 h-8 flex items-center justify-center text-sm font-content transition-all rounded",
            isDisabled && "opacity-30 cursor-not-allowed",
            isSelected
              ? "bg-content text-white"
              : isToday
              ? "border border-content text-content"
              : isOutsideMonth
              ? "text-muted-foreground"
              : "text-content",
            !isDisabled && !isSelected && "hover:bg-background-muted"
          )}
        >
          {day.getDate()}
        </button>
      );
    });
  }, [currentMonth, selectedDate, today, minDate, maxDate]);

  // Group days into weeks
  const weekRows = React.useMemo(() => {
    const rows = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
      rows.push(
        <div key={i} className="grid grid-cols-7 gap-1">
          {calendarDays.slice(i, i + 7)}
        </div>
      );
    }
    return rows;
  }, [calendarDays]);

  return (
    <div ref={containerRef} className={cn("w-full relative", className)}>
      {label && (
        <label htmlFor={name} className="block text-sm font-content text-content mb-[12px]">
          {label}
        </label>
      )}
      <div className="relative w-full">
        <div
          className={cn(
            "flex items-center border bg-white cursor-pointer h-[49px] rounded-[8px] px-5 py-[19px] transition-colors font-content text-base",
            error 
              ? "border-input-error focus-visible:ring-input-error focus-visible:border-input-error" 
              : "border-[#E0E0E0] hover:border-content focus-within:border-content focus-within:ring-1 focus-within:ring-content",
            readOnly && "cursor-not-allowed opacity-50"
          )}
          onClick={() => !readOnly && setIsOpen(!isOpen)}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <div
            className={cn(
              "flex-1 text-base font-content",
              selectedDate ? "text-content" : "text-content opacity-30"
            )}
          >
            {selectedDate
              ? format(selectedDate, "dd/MM/yyyy", { locale: fr })
              : placeholder}
          </div>
          {isClearable && selectedDate && (
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center justify-center ml-2 hover:opacity-70 transition-opacity"
            >
              <X className="h-4 w-4 text-content" />
            </button>
          )}
        </div>

        {isOpen && !readOnly && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <div
              className="absolute z-50 mt-2 bg-white border border-[#E0E0E0] shadow-lg left-0 min-w-[280px] rounded-[8px] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4">
                {/* Header with navigation */}
                <div className="flex justify-between items-center mb-4 px-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevMonth();
                    }}
                    className="p-2 hover:bg-background-muted rounded transition-colors text-content"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <h3 className="text-base font-content font-semibold text-content capitalize">
                    {getMonthName(currentMonth)} {currentMonth.getFullYear()}
                  </h3>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextMonth();
                    }}
                    className="p-2 hover:bg-background-muted rounded transition-colors text-content"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Days of week header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {["L", "M", "M", "J", "V", "S", "D"].map((day, index) => (
                    <div
                      key={index}
                      className="text-center text-xs font-content font-semibold text-content py-2"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar grid */}
                <div className="flex flex-col gap-1">{weekRows}</div>

                {/* Footer */}
                <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-[#E0E0E0]">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="bg-white border border-content text-content hover:bg-content hover:text-white transition-colors font-content"
                  >
                    Fermer
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
