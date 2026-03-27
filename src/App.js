import React, { useState, useEffect, useContext } from "react";
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import Services from "./components/Services";
import Massagesend from "./components/Massagesend";
import Contact from "./components/Contact";

// Contexts
import { LanguageProvider } from "./hooks/LanguageContext";
import { ThemeProvider, ThemeContext } from "./hooks/ThemeContext";
import useOnlineStatus from "./hooks/useOnlineStatus";


function Layout() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const { theme } = useContext(ThemeContext); 
  const themeColors = {
    red: "#ff0000",
    blue: "#007bff",
    orange: "#ff7f00",
  };

  const currentColor = themeColors[theme] || "#ff0000";

  // Loading animation on route change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: theme === "red" ? "#121212" : theme === "blue" ? "#e0f0ff" : "#fff3e0",
          color: theme === "red" ? "#fff" : "#000",
          fontSize: "24px",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            border: `6px solid ${currentColor}33`,
            borderTop: `6px solid ${currentColor}`, 
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            marginBottom: "20px",
            animation: "spin 1s linear infinite",
          }}
        ></div>
        Loading...
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

// Router Setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Hero /> },
      { path: "/products", element: <Products /> },
      { path: "/products/:id", element: <ProductDetails /> },
      {
        path: "/services",
        element: (
          <>
            <Services />
            <Massagesend />
          </>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

function App() {
    const isOnline = useOnlineStatus();

  return (
<>
        <div>
      {isOnline ? (
      <LanguageProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </LanguageProvider>
      ) : (
        <p style={{ color: "black",   display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    margin: 0,
    fontSize: "24px",
    fontWeight: "bold",
      backgroundColor: "#f8f9fa",
}}>No Internet Connection ❌</p>
      )}
    </div>

    </>
  );
}

export default App;