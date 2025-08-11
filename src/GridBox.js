import React, { useState } from "react";

function GridBox(
  index,
  selectedGrid,
  setSelectedGrid,
  currentCount,
  setCurrentCount
) {
  const gridIndex = index.index;

  const handleClick = (e, index) => {
    debugger;
    console.log("clieck", index, selectedGrid);
    const currentData = selectedGrid;
    currentData[index] = currentCount;
    console.log(currentData, "currentData");
    setSelectedGrid(currentData);
    setCurrentCount(currentCount + 1);
  };
  console.log(selectedGrid);
  return (
    // <div className="App">
    <div
      className="grid-items"
      key={gridIndex}
      onClick={(e) => handleClick(e, gridIndex)}
    >
      {/* {selectedGrid[gridIndex] ?? ""} */}
    </div>
    // </div>
  );
}

export default GridBox;
