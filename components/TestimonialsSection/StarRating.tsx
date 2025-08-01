import { StarIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";

type StarRatingProps = {
  rating: number;
  maxRating?: number;
};

const StarRating = ({ rating, maxRating = 5 }: StarRatingProps) => {
  return (
    <div className="flex items-center">
      {Array.from({ length: maxRating }).map((_, index) => (
        <StarIcon
          key={index}
          className={clsx(
            "h-5 w-5",
            index < rating ? "text-orange-400" : "text-slate-300"
          )}
        />
      ))}
    </div>
  );
};

export default StarRating;
