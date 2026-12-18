import { useState } from "react";
import PosterPlaceholder from "../../../components/PosterPlaceholder";
import type { Cartoon } from "../catalogue.types";
import { Link } from "react-router";

type CartoonCardProps = {
  cartoon: Cartoon;
};

function CartoonCard({ cartoon }: CartoonCardProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  const metadata = [cartoon.year, cartoon.network]
    .filter((value) => value != null)
    .join(" - ");

  return (
    <Link to={`/catalogue/${cartoon.id}`} className="group">
      <article className="flex flex-col gap-2">
        <div className="aspect-3/4 w-full overflow-hidden rounded-md">
          {!cartoon.posterUrl || loadFailed ? (
            <PosterPlaceholder />
          ) : (
            <img
              className="h-full w-full object-cover"
              src={cartoon.posterUrl}
              alt={`Poster for ${cartoon.name}`}
              onError={() => setLoadFailed(true)}
              loading="lazy"
            />
          )}
        </div>

        <div>
          <p className="font-semibold text-base-content group-hover:text-primary">{cartoon.name}</p>
          <p className="text-base-content/70">{metadata}</p>
        </div>
      </article>
    </Link>
  );
}

export default CartoonCard;
