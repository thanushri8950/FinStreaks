import { useState } from "react";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <>
      {started ? (
        <Dashboard />
      ) : (
        <Landing onStart={() => setStarted(true)} />
      )}
    </>
  );
}

export default App;