import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import About from "./components/About.js";
import Body from "./components/Body";
import {Contact} from "./components/Contactus"
import { createBrowserRouter, RouterProvider } from "react-router";

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path:"/contact",
    element:<Contact />
  }
]);

const root = createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
