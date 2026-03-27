import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // Default to red 
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem("theme");
        return saved ? saved : "red";
    });

    useEffect(() => {
        const themes = {
            red: { bg: "#121212", text: "#ffffff", btn: "#ff0000", shadow: "red" },
            blue: { bg: "#e0f0ff", text: "#000000", btn: "#007bff", shadow: "#007bff" },
            orange: { bg: "#fff3e0", text: "#000000", btn: "#ff7f00", shadow: "orange" },
        };

        const root = document.documentElement;

        if (theme === "red") {
            root.style.setProperty("--primary-color", "#dc3545");
        } else if (theme === "blue") {
            root.style.setProperty("--primary-color", "#007bff");
        } else {
            root.style.setProperty("--primary-color", "#ff7f00");
        }

        //   /////// FAQ Section ////
        if (theme === "red") {
            root.style.setProperty("--primary-color", "#dc3545");
            root.style.setProperty("--primary-dark", "#b02a37");
        }
        else if (theme === "blue") {
            root.style.setProperty("--primary-color", "#0d6efd");
            root.style.setProperty("--primary-dark", "#084298");
        }
        else {
            root.style.setProperty("--primary-color", "#ff7f00");
            root.style.setProperty("--primary-dark", "#cc6600");
        }

        ///////////// hover card ////
        if (theme === "red") {
            root.style.setProperty("--primary-color", "#dc3545");
            root.style.setProperty("--card-gradient", "linear-gradient(135deg, #dc3545, #000)");
            root.style.setProperty("--card-shadow", "rgba(220,53,69,0.4)");
        }
        else if (theme === "blue") {
            root.style.setProperty("--primary-color", "#0d6efd");
            root.style.setProperty("--card-gradient", "linear-gradient(135deg, #0d6efd, #000)");
            root.style.setProperty("--card-shadow", "rgba(13,110,253,0.4)");
        }
        else {
            root.style.setProperty("--primary-color", "#ff7f00");
            root.style.setProperty("--card-gradient", "linear-gradient(135deg, #ff7f00, #000)");
            root.style.setProperty("--card-shadow", "rgba(255,127,0,0.4)");
        }

        const currentTheme = themes[theme] || themes.red;

        // Save current theme in localStorage
        localStorage.setItem("theme", theme);

        // Body background & text
        document.body.style.backgroundColor = currentTheme.bg;
        document.body.style.color = currentTheme.text;

        //  buttons
        document.body.style.setProperty("--btn-color", currentTheme.btn);

        // ///// underline
        document.body.style.setProperty("--link-hover-color", currentTheme.btn);

        // text shadow
        document.body.style.setProperty("--text-shadow-color", currentTheme.shadow);

    }, [theme]);

    const toggleTheme = (selectedTheme) => {
        if (selectedTheme) {
            setTheme(selectedTheme);
        } else {
            if (theme === "red") setTheme("blue");
            else if (theme === "blue") setTheme("orange");
            else setTheme("red");
        }
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};