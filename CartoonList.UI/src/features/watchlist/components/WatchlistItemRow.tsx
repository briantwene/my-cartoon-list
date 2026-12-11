import { useState } from "react";
import type { WatchlistItem } from "../watchlist.types";
import { watchStatusLabels } from "../WatchStatusLabels";
import PosterPlaceholder from "../../../components/PosterPlaceholder";
import { Link } from "react-router";

type WatchlistItemProps = {
  item: WatchlistItem;
  onEdit: () => void;
  onDelete: () => void;
};

function WatchlistItemRow({ item, onEdit, onDelete }: WatchlistItemProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  const rating = item.rating === null ? "Not Rated" : `${item.rating}/10`;

  return (
    <li className="list-row items-center">
      {/* Poster */}
      <div className="w-20 md:w-28 shrink-0 aspect-3/4 overflow-hidden rounded-md">
        {!item.posterUrl || loadFailed ? (
          <PosterPlaceholder />
        ) : (
          <img
            className="w-full h-full object-cover"
            src={item.posterUrl}
            alt={`${item.cartoonName} poster`}
            onError={() => setLoadFailed(true)}
            loading="lazy"
          />
        )}
      </div>
      {/* Info & Actions */}
      <div className="flex flex-col justify-between gap-2 min-w-0 flex-1 md:grid md:grid-cols-[minmax(0,1fr)_8rem_auto] md:items-center">
        {/* name and status */}
        <div className="flex flex-col gap-2 min-w-0 wrap-break-word">
          <Link
            to={`/catalogue/${item.cartoonId}`}
            className="font-semibold hover:text-primary"
          >
            {item.cartoonName}
          </Link>
          <div className="badge badge-primary">
            {watchStatusLabels[item.status]}
          </div>
        </div>

        {/* Other metadata */}
        <div>
          <p className="text-base-content/70">
            Rating: <span className="font-medium">{rating}</span>
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button className="btn" onClick={onEdit}>
            Edit
          </button>
          <button className="btn btn-error btn-soft" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}

export default WatchlistItemRow;
