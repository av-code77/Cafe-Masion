import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layouts from "./layouts/Layouts";
import Home from "./page/Home";
import About from "./page/About";
import Contacts from "./page/Contacts";
import Menu from "./page/Menu";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layouts />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "contacts",
          element: <Contacts />,
        },
        {
          path: "menu",
          element: <Menu />,
        },
      ],
    },
  ]);

  return (
    <div className="relative">
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
