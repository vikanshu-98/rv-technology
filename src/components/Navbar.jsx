import { useState,useEffect} from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import logo from "/src/assets/rv-logo.png";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/healthcare", label: "Healthcare" },
  { to: "/talent", label: "Talent" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark,setDark]  = useState(false);
  useEffect(()=>{
    const saved = localStorage.getItem("theme");
    const preferdDark = window.matchMedia("(prefers-color-scheme:dark)").matches
     const shouldBeDark = saved ? saved === "dark" : preferdDark;
     setDark(shouldBeDark)
     document.documentElement.classList.toggle("dark",shouldBeDark)
  },[]);
  const toggleTheme = () =>{
    const next = !isDark
    setDark(next)
    document.documentElement.classList.toggle("dark",next)
    localStorage.setItem("theme",next ? "dark" : "light")
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-black/10 dark:border-white/5">
      <nav className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-20 py-3 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <img src={logo} alt="RV Technology Pvt. Ltd. logo" className="h-9 w-auto" />
          <span className="font-heading text-lg tracking-wide">
            RV Technology Pvt. Ltd.
          </span>
        </NavLink>
        <div className="hidden md:flex gap-6 text-sm  items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-colors ${
                  isActive ? "text-primary" : "text-gray-300 hover:text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button type="button" onClick={toggleTheme} 
          className="inline-flex h-10 px-3 items-center justify-center rounded-xl border border-black/10 dark:border-white/15 bg-card/80 text-text hover:bg-card transition-colors"
          aria-label="toggle theme" title="Toggle theme">
            {isDark?"☀️ Light":"🌙 Dark"}
          </button> 
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-card/90 backdrop-blur-xl"
          >
            <div className="px-4 py-3 flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-primary/20 text-primary"
                        : "text-gray-300 hover:text-primary hover:bg-white/5"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

