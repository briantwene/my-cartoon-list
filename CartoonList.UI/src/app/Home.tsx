import { Link } from "react-router";
import Carousel from "../components/Carousel";

function Home() {
  return (
    <div
      id="home"
      className="flex-1 mx-auto px-4 py-5 w-full max-w-7xl flex flex-col-reverse lg:flex-row gap-6"
    >
      <section className="flex flex-col gap-9 items-center lg:justify-center lg:flex-1 lg:items-start">
        <h1 className="text-5xl lg:text-7xl font-bold text-center lg:text-start">
          Rediscover your childhood favorites.
        </h1>
        <p className="lg:text-xl text-base-content/70 text-center lg:text-start">
          Track the cartoons you've watched, rate your favorites and remember
          the shows that made your childhood
        </p>
        <Link to="/search" className="btn btn-primary">
          Explore Cartoons
        </Link>
      </section>

      <section className="flex-1">
        <Carousel />
      </section>
    </div>
  );
}

export default Home;
