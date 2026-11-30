import { Form, Link, NavLink } from 'react-router';
import type { UserInfoResponse } from '../features/auth/types';

type HeaderProps = {
  user: UserInfoResponse | null;
};

function Header({ user }: HeaderProps) {
  return (
    <header className="border-b border-white/10 bg-brand-surface h-16 flex">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-bold text-slate-100">
          CartoonList 🗣️🔥🔥🔥
        </NavLink>
        <nav className="flex gap-6 items-center">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          {user && <Link to="/my-list">My List</Link>}
        </nav>
        <section className="flex gap-6">
          {user ? (
            <>
              <p>{user.email}</p>
              <Form method="post" action="/logout">
                <button type="submit">Log out</button>
              </Form>
            </>
          ) : (
            <>
              <Link to="/register">Sign Up</Link>
              <Link to="/login">Log In</Link>
            </>
          )}
        </section>
      </div>
    </header>
  );
}

export default Header;
