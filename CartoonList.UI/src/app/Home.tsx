import { Link } from "react-router";
import { toast } from "sonner";

function Home() {
  return (
    <div id="home">
      <section className="home-hero">
        <h1>Rediscover your childhood favorites</h1>
        <p>
          Track the cartoons you've watched, rate your favorites and remember
          the shows that made your childhood
        </p>
        <Link to="/search" className="btn btn-primary btn-lg">
          Explore Cartoons
        </Link>
      </section>

      <section className="home-featured">
        <h2>Your cartoons, your memories</h2>
        <div>{/* slideshow of cartoons here */}</div>
      </section>

      <button className="btn btn-primary" onClick={() => toast.success("frie")}>
        RAJJJJ
      </button>
    </div>
  );
}

export default Home;
