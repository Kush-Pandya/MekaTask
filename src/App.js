import { useState } from "react";
import "./App.css";
import GridBox from "./GridBox";

function App() {
  const items = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const [selectedGrid, setSelectedGrid] = useState({});
  const [currentCount, setCurrentCount] = useState(0);
  const handleClear = () => {
    setSelectedGrid({});
    setCurrentCount(0);
  };
  return (
    <div className="App">
      <header className="App-header">
        <div
          style={{
            display: "flex",
            alignContent: "center",
            alignItems: "center",
          }}
        >
          Time 1 hr
        </div>
        <div className="grid-container">
          {items.map((index) => (
            <GridBox
              index={index}
              selectedGrid={selectedGrid}
              setSelectedGrid={setSelectedGrid}
              currentCount={currentCount}
              setCurrentCount={setCurrentCount}
            />
          ))}
        </div>
        <button onClick={handleClear}>Clear</button>
      </header>
    </div>
  );
}

export default App;
