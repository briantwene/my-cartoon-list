import { Link } from 'react-router';

function Home() {
  return (
    <div id="home">
      <section className="home-hero">
        <h1>Rediscover your childhood favorites</h1>
        <p>
          Track the cartoons you've watched, rate your favorites and remember the shows that made
          your childhood
        </p>
        <Link
          to="/search"
          className="rounded-lg bg-brand-primary px-5 py-3 font-semibold text-white hover:bg-violet-500"
        >
          Explore Cartoons
        </Link>
      </section>

      <section className="home-featured">
        <h2>Your cartoons, your memories</h2>
        <div>{/* slideshow of cartoons here */}</div>
      </section>
    </div>
  );
}

export default Home;
