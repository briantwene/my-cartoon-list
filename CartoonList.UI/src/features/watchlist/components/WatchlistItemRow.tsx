import { useState } from "react";
import type { WatchlistItem } from "../watchlist.types";
import { watchStatusLabels } from "../WatchStatusLabels";
import PosterPlaceholder from "../../../components/PosterPlaceholder";

type WatchlistItemProps = {
  item: WatchlistItem;
  onEdit: () => void;
  onDelete: () => void;
};

function WatchlistItemRow({ item, onEdit, onDelete }: WatchlistItemProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  const rating = item.rating === null ? "-" : `${item.rating}/10`;
  const nostalgiaRating =
    item.nostalgiaRating === null ? "-" : `${item.nostalgiaRating}/10`;
  return (
    <li className="list-row" key={item.cartoonId}>
      <div>
        {!item.posterUrl || loadFailed ? (
          <PosterPlaceholder />
        ) : (
          <img
            className="size-20"
            src={item.posterUrl}
            onError={() => setLoadFailed(true)}
            loading="lazy"
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-semibold">{item.cartoonName}</div>
        <div className="badge badge-primary">
          {watchStatusLabels[item.status]}
        </div>
        <div className="text-brand-muted">Rating: {rating}</div>
        <div className="text-brand-muted">
          Nostalgia Rating: {nostalgiaRating}
        </div>
      </div>
      <button className="btn" onClick={onEdit}>
        Edit
      </button>
      <button className="btn" onClick={onDelete}>
        Delete
      </button>
    </li>
  );
}

export default WatchlistItemRow;
