import { useState } from "react";
import PosterPlaceholder from "../../../components/PosterPlaceholder";
import type { Cartoon } from "../types";

type CartoonCardProps = {
  cartoon: Cartoon;
};

function CartoonCard({ cartoon }: CartoonCardProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  const metadata = [cartoon.year, cartoon.network]
    .filter((value) => value != null)
    .join(" - ");

  return (
    <article className="flex flex-col gap-2">
      <div className="aspect-3/4 w-full overflow-hidden rounded">
        {!cartoon.posterUrl || loadFailed ? (
          <PosterPlaceholder />
        ) : (
          <img
            className="h-full w-full object-fill"
            src={cartoon.posterUrl}
            alt={`Poster for ${cartoon.name}`}
            onError={() => setLoadFailed(true)}
            loading="lazy"
          />
        )}
      </div>

      <div className="">
        <p className="font-semibold text-brand-text">{cartoon.name}</p>
        <p className="text-brand-muted">{metadata}</p>
      </div>
    </article>
  );
}

export default CartoonCard;
