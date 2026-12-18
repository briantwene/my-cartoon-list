import { Form, Link, NavLink } from "react-router";
import type { UserInfoResponse } from "../features/auth/types";
import { MenuIcon } from "lucide-react";
import { useEffect, useRef } from "react";

type HeaderProps = {
  user: UserInfoResponse | null;
};

function Header({ user }: HeaderProps) {
  const navRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = () => {
    if (navRef.current) {
      navRef.current.open = false;
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const menu = navRef.current;
      if (
        menu?.open &&
        event.target instanceof Node &&
        !menu?.contains(event.target)
      ) {
        menu.open = false;
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <header className="border-b border-base-300 bg-base-200 h-16 flex">
      <div className="mx-auto w-full h-full max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-xl font-bold text-base-content">
          CartoonList 🔥
        </NavLink>
        <nav className="hidden lg:flex gap-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : "text-base-content"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : "text-base-content"
            }
          >
            Search
          </NavLink>
          {user && (
            <NavLink
              to="/my-list"
              className={({ isActive }) =>
                isActive ? "text-primary font-bold" : "text-base-content"
              }
            >
              My List
            </NavLink>
          )}
        </nav>
        <section className="hidden lg:flex items-center gap-2">
          {user ? (
            <>
              <p className="max-w-48 truncate" title={user.email}>
                {user.email}
              </p>
              <Form method="post" action="/logout">
                <button
                  type="submit"
                  className="btn btn-ghost btn-sm text-base font-normal"
                >
                  Log out
                </button>
              </Form>
            </>
          ) : (
            <>
              <Link
                to="/register"
                className="btn btn-ghost btn-sm text-base font-normal"
              >
                Sign Up
              </Link>
              <Link
                to="/login"
                className="btn btn-ghost btn-sm text-base font-normal"
              >
                Log In
              </Link>
            </>
          )}
        </section>

        <details ref={navRef} className="dropdown dropdown-end lg:hidden">
          <summary className="btn btn-ghost btn-square">
            <MenuIcon />
          </summary>
          <ul className="menu dropdown-content z-10 w-52 p-2 rounded-box bg-base-200 shadow">
            <li>
              <NavLink
                to="/"
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? "menu-active" : "")}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/search"
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? "menu-active" : "")}
              >
                Search
              </NavLink>
            </li>
            {user && (
              <li>
                <NavLink
                  to="/my-list"
                  onClick={closeMenu}
                  className={({ isActive }) => (isActive ? "menu-active" : "")}
                >
                  My List
                </NavLink>
              </li>
            )}
            {user ? (
              <>
                <li>
                  <span>{user.email}</span>
                </li>
                <li>
                  <Form method="post" action="/logout" onSubmit={closeMenu}>
                    <button type="submit" className="w-full text-left">
                      Log out
                    </button>
                  </Form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/register" onClick={closeMenu}>
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link to="/login" onClick={closeMenu}>
                    Log In
                  </Link>
                </li>
              </>
            )}
          </ul>
        </details>
      </div>
    </header>
  );
}

export default Header;
