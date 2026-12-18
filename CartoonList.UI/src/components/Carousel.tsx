import { useEffect, useState } from "react";

type FeaturedCartoon = {
  url: string;
  name: string;
};
const featured: FeaturedCartoon[] = [
  {
    name: "Avatar: The Last Airbender",
    url: "https://static.tvmaze.com/uploads/images/medium_portrait/79/199224.jpg"
  },
  {
    name: "Adventure Time",
    url: "https://static.tvmaze.com/uploads/images/medium_portrait/1/4898.jpg"
  },
  {
    name: "Gravity Falls",
    url: "https://static.tvmaze.com/uploads/images/medium_portrait/2/6140.jpg"
  }
];

function Carousel() {
  const [featuredCartoonIndex, setFeaturedCartoonIndex] = useState<number>(0);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setFeaturedCartoonIndex((prev) => {
        if (prev < featured.length - 1) {
          return prev + 1;
        }
        return 0;
      });
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, [featuredCartoonIndex]);

  return (
    <article className="flex flex-col items-center justify-center gap-4 h-full overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${featuredCartoonIndex * 100}%)` }}
      >
        {featured.map(({ url, name }) => (
          <div className="w-full shrink-0" key={name}>
            <img
              className=" mx-auto object-cover rounded-md"
              src={url}
              loading="lazy"
              alt={name}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4">
        <p className="font-semibold text-base-content">
          {featured[featuredCartoonIndex].name}
        </p>
        <div className="h-1 w-full flex gap-2">
          {featured.map(({ name }, index) => (
            <button
              key={`${name}-btn`}
              className={`flex-1 rounded ${featuredCartoonIndex === index ? "bg-primary" : "bg-base-200"}`}
              onClick={() => setFeaturedCartoonIndex(index)}
              aria-label={`Show ${name}`}
            ></button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Carousel;
