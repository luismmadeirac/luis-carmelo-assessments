interface StarRatingProps {
  rate: number;
  count?: number;
  max?: number;
}

export default function StarRating({ rate, count, max = 5 }: StarRatingProps) {
  const filled = Math.round(rate);

  return (
    <div className="flex items-center gap-1 text-sm">
      <span aria-label={`Rated ${rate} out of ${max}`} role="img">
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={i < filled ? "text-yellow-500" : "text-gray-300"}
          >
            ★
          </span>
        ))}
      </span>
      <span className="text-gray-600">
        {rate.toFixed(1)}
        {count !== undefined && ` (${count})`}
      </span>
    </div>
  );
}
