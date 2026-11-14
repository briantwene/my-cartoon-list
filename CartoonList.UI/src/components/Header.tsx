import { Link, NavLink } from "react-router";

function Header() {
  return (
    <header className="border-b border-white/10 bg-brand-surface h-16 flex">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-bold text-slate-100">CartoonList 🗣️🔥🔥🔥</NavLink>
        <nav className="flex gap-6 items-center">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/my-list">My List</Link>
        </nav>
        <section className="flex gap-6">
          <Link to="/">Sign Up</Link>
          <Link to="/">Log In</Link>
        </section>
      </div>
    </header>
  );
}

export default Header;
