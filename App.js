import React from "react";
import { createRoot } from "react-dom/client";

const Greet = () => {
  return (
    <div>
      <h1>Hello World This is FeastUp your Food Delivery Partner</h1>
    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<Greet />);
