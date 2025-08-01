import React from "react";

import { Moon, Sun } from "lucide-react";

const Header = () => {
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    const storedValue = localStorage.getItem("isDarkMode");
    return storedValue === "true";
  });

  const toggleDarkMode = () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    localStorage.setItem("isDarkMode", newValue.toString());
    document.body.classList.toggle("dark", newValue);
  };

  React.useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return (
    <div className="border-b border-b-gray-100 h-[60px] flex items-center justify-between px-2 md:px-20">
      <h1 className="text-3xl text-black font-bold dark:text-white">
        zipBoard
      </h1>
      <button
        onClick={toggleDarkMode}
        className="flex items-center gap-2 cursor-pointer"
      >
        {isDarkMode ? (
          <>
            <Sun size={20} className="text-white" />
          </>
        ) : (
          <>
            <Moon size={20} />
          </>
        )}
      </button>
    </div>
  );
};

export default Header;
