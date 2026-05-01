import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DecryptedText from "../components/ui/DecryptedText";

const FloatingNavbar = () => {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", id: "home", path: "/" },
    { name: "About", id: "about", path: "/about" },
    { name: "Projects", id: "projects", path: "/projects" },
    { name: "Contact", id: "contact", path: "/contact" },
  ];

  useEffect(() => {
    setMounted(true);

    const savedTheme = localStorage.getItem("theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme || systemTheme;

    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Set active section based on current path
    const currentItem = navItems.find(item => item.path === location.pathname);
    if (currentItem) {
      setActiveSection(currentItem.id);
    }
  }, [location.pathname]);

  const handleNavClick = (id: string, path: string) => {
    if (location.pathname === "/" && id !== "home") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveSection(id);
      } else {
        navigate(path);
      }
    } else {
      navigate(path);
    }
    setIsOpen(false);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  useEffect(() => {
    if (location.pathname !== "/") return;

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element && observerRef.current) {
        observerRef.current.observe(element);
      }
    });

    return () => {
      if (observerRef.current) {
        navItems.forEach((item) => {
          const element = document.getElementById(item.id);
          if (element) {
            observerRef.current?.unobserve(element);
          }
        });
      }
    };
  }, [location.pathname]);

  if (!mounted) return null;

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <nav
        className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ease-in-out ${isScrolled
          ? "w-11/12 max-w-4xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg shadow-xl border border-gray-200/20 dark:border-gray-700/20"
          : "w-11/12 max-w-6xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg border border-gray-200/10 dark:border-gray-700/10"
          } rounded-2xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="py-3 sm:py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0" onClick={() => handleNavClick("home", "/")}>
              <DecryptedText
                text="Sasi."
                className="font-poppins text-2xl sm:text-4 font-semibold"
                animateOn="view"
                revealDirection="center"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => (
                <div
                  key={item.id}
                  className="relative overflow-hidden rounded-xl"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNavClick(item.id, item.path)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium relative z-10 ${activeSection === item.id
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
                      : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                  </motion.button>
                </div>
              ))}
            </div>

            {/* Theme Toggle & Mobile Menu */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-105"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                )}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 sm:p-2.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all duration-200"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-64 opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
          >
            <div className="space-y-1 pt-2 border-t border-gray-200/20 dark:border-gray-700/20">
              {navItems.map((item) => (
                <div
                  key={item.id}
                  className="relative overflow-hidden rounded-xl"
                >
                  <button
                    onClick={() => handleNavClick(item.id, item.path)}
                    className={`block w-full text-left py-3 px-4 text-sm font-medium rounded-xl transition-all duration-200 relative z-10 ${activeSection === item.id
                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default FloatingNavbar;
