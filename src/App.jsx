import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "./shared/state/themeSlice";

const App = () => {
  let dispatch = useDispatch();
  let { mode } = useSelector((state) => state.theme);
  console.log("m,ode", mode);

  useEffect(() => {
    if (mode === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [mode]);

  return (
    <div>
      <h1>Team sync</h1>
      <button onClick={() => dispatch(toggleTheme())}>Change theme</button>
    </div>
  );
};

export default App;
