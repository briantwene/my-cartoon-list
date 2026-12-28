import { getCurrentYear } from "../lib/GetCurrentYear";

function Footer() {
  return (
    <footer className="py-5 flex justify-between border-t border-base-300 bg-base-200">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-col sm:flex-row">
        <p>© {getCurrentYear()} CartoonList</p>
        <p>Made for cartoon lovers.</p>
        <p>
          Catalogue data from <a href="https://www.tvmaze.com/">TVmaze</a>
          {" · "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
