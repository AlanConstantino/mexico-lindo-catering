"use client";

import { useState, useEffect } from "react";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import { Calendar, Clock } from "lucide-react";
import { bookingConfig } from "@/config/booking.config";
import { generateTimeSlots, formatTime } from "@/lib/utils";

interface DateTimePickerProps {
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  bookedSlots?: { date: string; count: number }[];
}

export function DateTimePicker({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  bookedSlots = [],
}: DateTimePickerProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const minDate = addDays(new Date(), bookingConfig.minAdvanceBookingDays);
  const maxDate = addDays(new Date(), bookingConfig.maxAdvanceBookingDays);

  const timeSlots = generateTimeSlots(
    bookingConfig.operatingHours.start,
    bookingConfig.operatingHours.end
  );

  const isDateAvailable = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const dayOfWeek = date.getDay();

    // Check if day is in operating days
    if (!bookingConfig.operatingDays.includes(dayOfWeek)) {
      return false;
    }

    // Check if date is blocked
    if (bookingConfig.blockedDates.includes(dateStr)) {
      return false;
    }

    // Check capacity
    const bookedForDate = bookedSlots.find((s) => s.date === dateStr);
    if (bookedForDate && bookedForDate.count >= bookingConfig.maxEventsPerDay) {
      return false;
    }

    return true;
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: (Date | null)[] = [];

    // Add empty slots for days before the first day
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    // Add all days in the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="space-y-6">
      {/* Date Picker */}
      <div>
        <label className="flex items-center gap-2 text-lg font-semibold text-[#006341] mb-4">
          <Calendar size={20} />
          Select Date
        </label>

        <div className="bg-white rounded-xl shadow-md p-4">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              &lt;
            </button>
            <span className="font-semibold">
              {format(currentMonth, "MMMM yyyy")}
            </span>
            <button
              type="button"
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              &gt;
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-sm text-gray-500 font-medium">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} />;
              }

              const dateStr = format(day, "yyyy-MM-dd");
              const isSelected = dateStr === selectedDate;
              const isPast = isBefore(day, startOfDay(minDate));
              const isTooFar = isBefore(maxDate, day);
              const isAvailable = !isPast && !isTooFar && isDateAvailable(day);

              return (
                <button
                  key={dateStr}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => onDateChange(dateStr)}
                  className={`
                    p-2 text-sm rounded-lg transition-colors
                    ${isSelected ? "bg-[#006341] text-white" : ""}
                    ${!isSelected && isAvailable ? "hover:bg-[#a2fbcc] hover:text-[#006341]" : ""}
                    ${!isAvailable ? "text-gray-300 cursor-not-allowed" : ""}
                  `}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Time Picker */}
      {selectedDate && (
        <div>
          <label className="flex items-center gap-2 text-lg font-semibold text-[#006341] mb-4">
            <Clock size={20} />
            Select Start Time
          </label>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => onTimeChange(time)}
                className={`
                  p-3 rounded-lg border-2 transition-colors
                  ${selectedTime === time
                    ? "border-[#006341] bg-[#006341] text-white"
                    : "border-gray-200 hover:border-[#006341] hover:bg-[#a2fbcc]/20"
                  }
                `}
              >
                {formatTime(time)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
