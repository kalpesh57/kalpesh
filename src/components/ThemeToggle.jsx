export default function ThemeToggle() {
  const toggleTheme = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-fixed"
      aria-label="Toggle theme"
    >
      🌙/☀️
    </button>
  );
}
