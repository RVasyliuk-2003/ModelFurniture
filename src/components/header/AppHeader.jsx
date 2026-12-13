import "./header.css";
import "../../../src/App.css";
import loupe from "./Images/loupe1.png";
import { useEffect, useState } from "react";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Features", "features"],
  ["Contact", "contact"],
];

const AppHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen, searchOpen]);

  const updateSearch = (value) => {
    setSearchQuery(value);
    const normalizedQuery = value.trim().toLocaleLowerCase();

    if (!normalizedQuery) {
      setSearchResults([]);
      return;
    }

    const results = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
    )
      .map((heading) => ({
        heading,
        title: heading.textContent.replace(/\s+/g, " ").trim(),
      }))
      .filter(({ title }) => title.toLocaleLowerCase().includes(normalizedQuery))
      .slice(0, 6);

    setSearchResults(results);
  };

  const goToHeading = (heading) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchResults[0]) goToHeading(searchResults[0].heading);
  };

  return (
    <>
      <div className="all_width">
        <header className="mainHeader">
          <a className="brandMark" href="#home" aria-label="DudeShape home">
            DudeShape<span>.</span>
          </a>

          <nav className="headerLink_ul" aria-label="Main navigation">
            {navigation.map(([label, target]) => (
              <a key={target} href={`#${target}`}>
                {label}
              </a>
            ))}
          </nav>

          <div className="rightNaviBtn">
            <button
              type="button"
              aria-label={searchOpen ? "Close search" : "Search headings"}
              aria-expanded={searchOpen}
              aria-controls="heading-search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <img src={loupe} alt="" />
            </button>
            <button
              className="menuToggle"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {menuOpen ? (
                  <path d="m6 6 12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
            {searchOpen && (
              <div className="searchPopover" id="heading-search">
                <form className="headingSearchForm" onSubmit={handleSearchSubmit}>
                  <label htmlFor="heading-search-input">Search page headings</label>
                  <input
                    id="heading-search-input"
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(event) => updateSearch(event.target.value)}
                    placeholder="Try ‘furniture’ or ‘about’"
                  />
                </form>
                {searchQuery.trim() ? (
                  searchResults.length ? (
                    <ul className="headingSearchResults">
                      {searchResults.map(({ heading, title }, index) => (
                        <li key={`${title}-${index}`}>
                          <button type="button" onClick={() => goToHeading(heading)}>
                            <span>{title}</span>
                            <span aria-hidden="true">↗</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="headingSearchEmpty">No matching headings found.</p>
                  )
                ) : (
                  <p className="headingSearchEmpty">Search by a section title.</p>
                )}
              </div>
            )}
          </div>
        </header>
      </div>

      <div className={`mobileMenuLayer${menuOpen ? " isOpen" : ""}`}>
        <button
          className="mobileMenuBackdrop"
          type="button"
          aria-label="Close navigation"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />
        <nav
          id="mobile-navigation"
          className="mobileMenuPanel"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          <div className="mobileMenuHeader">
            <span>Explore</span>
            <button
              className="mobileMenuClose"
              type="button"
              aria-label="Close navigation"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <ul>
            {navigation.map(([label, target], index) => (
              <li key={target} style={{ "--item-index": index }}>
                <a
                  href={`#${target}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{label}</span>
                  <span className="mobileMenuArrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mobileMenuCaption">
            Thoughtful furniture for modern living.
          </p>
        </nav>
      </div>
    </>
  );
};

export default AppHeader;
