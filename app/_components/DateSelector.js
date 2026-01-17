"use client";

import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";

function isAlreadyBooked(range, datesArr) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, { start: range?.from, end: range?.to })
    )
  );
}

function DateSelector({ settings, cabin, bookedDates }) {
  const { range, setRange, resetRange } = useReservation();

  const displayRange = isAlreadyBooked(range, bookedDates) ? {} : range;

  const { regularPrice, discount } = cabin;
  const numNights = differenceInDays(displayRange.to, displayRange.from);
  const cabinPrice = numNights * (regularPrice - discount);

  const { minBookingLength, maxBookingLength } = settings;

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        onSelect={setRange}
        selected={displayRange}
        min={minBookingLength + 1}
        max={maxBookingLength}
        fromMonth={new Date()}
        fromDate={new Date()}
        toYear={new Date().getFullYear() + 5}
        captionLayout="dropdown"
        numberOfMonths={2}
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
        classNames={{
          months: "flex flex-col md:flex-row gap-8",
          month: "space-y-4",

          caption: "flex justify-center relative items-center",
          caption_label: "text-sm font-bold text-gray-100",

          nav: "flex items-center",
          nav_button:
            "absolute h-6 w-6 bg-transparent p-1 text-accent-500 hover:text-accent-400 cursor-pointer transition-colors",
          nav_button_previous: "left-1",
          nav_button_next: "right-1",

          table: "w-full border-collapse",
          head_row: "flex",
          head_cell:
            "text-gray-400 font-normal text-[0.8rem] w-9 h-9 flex items-center justify-center",
          row: "flex w-full mt-2",

          day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-accent-600/20 text-gray-100 rounded-full transition-colors focus:outline-none",

          day_today: "font-bold text-accent-500",

          day_selected:
            "bg-accent-500 text-primary-900 hover:bg-accent-500 hover:text-primary-900 focus:bg-accent-500 focus:text-primary-900",

          day_range_middle:
            "aria-selected:bg-accent-500/20 aria-selected:text-accent-100 rounded-none",

          day_range_start: "rounded-r-none rounded-l-full",
          day_range_end: "rounded-l-none rounded-r-full",

          day_disabled: "text-gray-600 opacity-50 cursor-not-allowed",
          day_hidden: "invisible",
        }}
      />

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-[72px]">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-2xl">${regularPrice - discount}</span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span className="">/night</span>
          </p>
          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numNights}</span>
              </p>
              <p>
                <span className="text-lg font-bold uppercase">Total</span>{" "}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range.from || range.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;
