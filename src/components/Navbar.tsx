import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import DecryptedText from "../components/ui/DecryptedText";

const FloatingNavbar = () => {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    setMounted(true);

    // Initialize theme from localStorage or system preference
    const savedTheme = localStorage.getItem("theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    const initialTheme = savedTheme || systemTheme;

    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    // Handle scroll for floating effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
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
  }, []);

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
            <div className="flex-shrink-0">
              <DecryptedText
                text="Sasi."
                className="font-poppins text-2xl sm:text-4 font-semibold"
                animateOn="view"
                revealDirection="center"
              />
            </div>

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
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium relative z-10 ${activeSection === item.id
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
                      : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                    onMouseMove={(e) => {
                      if (activeSection !== item.id) {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        e.currentTarget.style.setProperty(
                          "--mouse-x",
                          `${x}px`
                        );
                        e.currentTarget.style.setProperty(
                          "--mouse-y",
                          `${y}px`
                        );
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeSection !== item.id) {
                        e.currentTarget.style.setProperty("--mouse-x", "50%");
                        e.currentTarget.style.setProperty("--mouse-y", "50%");
                      }
                    }}
                    style={
                      {
                        "--mouse-x": "50%",
                        "--mouse-y": "50%",
                      } as React.CSSProperties
                    }
                  >
                    {activeSection !== item.id && (
                      <div
                        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none"
                        style={{
                          background: `radial-gradient(100px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.08) 40%, transparent 70%)`,
                          borderRadius: "inherit",
                        }}
                      />
                    )}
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

              {/* Mobile menu button */}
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
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left py-3 px-4 text-sm font-medium rounded-xl transition-all duration-200 relative z-10 ${activeSection === item.id
                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                    onMouseMove={(e) => {
                      if (activeSection !== item.id) {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        e.currentTarget.style.setProperty(
                          "--mouse-x",
                          `${x}px`
                        );
                        e.currentTarget.style.setProperty(
                          "--mouse-y",
                          `${y}px`
                        );
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeSection !== item.id) {
                        e.currentTarget.style.setProperty("--mouse-x", "50%");
                        e.currentTarget.style.setProperty("--mouse-y", "50%");
                      }
                    }}
                    style={
                      {
                        "--mouse-x": "50%",
                        "--mouse-y": "50%",
                      } as React.CSSProperties
                    }
                  >
                    {activeSection !== item.id && (
                      <div
                        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none"
                        style={{
                          background: `radial-gradient(120px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.12), rgba(59, 130, 246, 0.06) 40%, transparent 70%)`,
                          borderRadius: "inherit",
                        }}
                      />
                    )}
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
