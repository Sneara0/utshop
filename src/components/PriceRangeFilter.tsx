"use client";

import { useState } from "react";

const PRICE_STEP = 1_000;
const PRICE_MARKS = [0, 100_000, 200_000, 300_000, 400_000, 500_000];
const MAX_PRICE = PRICE_MARKS[PRICE_MARKS.length - 1];

function formatPrice(value: number) {
  return `৳${value === 0 ? "0" : `${value / 1000}k`}`;
}

export default function PriceRangeFilter({
  initialMin,
  initialMax,
}: {
  initialMin: number;
  initialMax: number;
}) {
  const [minimum, setMinimum] = useState(initialMin);
  const [maximum, setMaximum] = useState(initialMax);
  const minimumPosition = (minimum / MAX_PRICE) * 100;
  const maximumPosition = (maximum / MAX_PRICE) * 100;

  return (
    <div className="ut-price-range">
      <div aria-hidden="true" className="ut-price-range-labels">
        {PRICE_MARKS.map((mark, index) => (
          <span
            className={`ut-price-range-label${index === 0 ? " ut-price-range-label-start" : ""}${index === PRICE_MARKS.length - 1 ? " ut-price-range-label-end" : ""}`}
            key={mark}
            style={{ left: `${(index / (PRICE_MARKS.length - 1)) * 100}%` }}
          >
            {formatPrice(mark)}
          </span>
        ))}
      </div>
      <div
        aria-label="Filter by price range"
        className="ut-price-range-control"
      >
        <div
          aria-hidden="true"
          className="ut-price-range-selection"
          style={{
            left: `${minimumPosition}%`,
            width: `${maximumPosition - minimumPosition}%`,
          }}
        />
        <input
          aria-label="Minimum price"
          aria-valuetext={formatPrice(minimum)}
          max={MAX_PRICE}
          min={0}
          onChange={(event) => {
            setMinimum(Math.min(Number(event.currentTarget.value), maximum - PRICE_STEP));
          }}
          step={PRICE_STEP}
          type="range"
          value={minimum}
        />
        <input
          aria-label="Maximum price"
          aria-valuetext={formatPrice(maximum)}
          max={MAX_PRICE}
          min={0}
          onChange={(event) => {
            setMaximum(Math.max(Number(event.currentTarget.value), minimum + PRICE_STEP));
          }}
          step={PRICE_STEP}
          type="range"
          value={maximum}
        />
      </div>
      <input name="minPrice" type="hidden" value={minimum} />
      <input name="maxPrice" type="hidden" value={maximum} />
    </div>
  );
}
