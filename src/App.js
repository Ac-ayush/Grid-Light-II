import { useEffect, useRef, useState } from "react";
import "./styles.css";

/**
 * Problem Link: https://namastedev.com/practice/grid-lights-ii
 * Problem Statement : Build a grid of light cells where you can click on cells to activate them, turning them green. When all the cells are activated, all the cells will be deactivated one by one in the reverse order they were activated with 300ms interval in between them.
 */

const GridGame = ({ data }) => {
  const [gridData, setGridData] = useState(data);
  const cellOrderRef = useRef([]);
  const startDeactivation = useRef(false);

  const handleCellClick = (cellIndex) => {
    if (startDeactivation.current) return; //Lock during Deactivation
    setGridData((prev) => {
      const newGridData = prev.map((value, index) => {
        if (index === cellIndex && !value) {
          if (!cellOrderRef.current?.includes(index)) {
            cellOrderRef.current?.push(index);

            if (cellOrderRef.current.length === gridData.length) {
              startDeactivation.current = true;
            }
          }
          return 1;
        }
        return value;
      });

      return newGridData;
    });
  };

  useEffect(() => {
    if (startDeactivation.current && cellOrderRef.current.length) {
      const lastIndexInserted = cellOrderRef.current.pop();

      // Reset Flag for fresh start
      if (!cellOrderRef.current?.length) {
        startDeactivation.current = false;
      }

      const timerId = setTimeout(() => {
        setGridData((prev) => {
          const newState = [...prev];
          newState[lastIndexInserted] = 0;
          return newState;
        });
      }, 300);

      return () => {
        clearTimeout(timerId);
      };
    }
  }, [gridData]);

  return (
    <div className="grid">
      {gridData.map((value, index) => {
        return (
          <div
            className="cell"
            style={{ backgroundColor: value ? "green" : "" }}
            onClick={() => handleCellClick(index)}
            key={`${value}#${index}`}
          ></div>
        );
      })}
    </div>
  );
};

const GridDashboard = ({ gridSize = 9 }) => {
  const griddata = [];
  for (let i = 0; i < gridSize; i++) {
    griddata.push(0);
  }
  return (
    <div className="dashboard">
      <GridGame data={griddata} />
    </div>
  );
};

export default function App() {
  return (
    <div className="App">
      <h1>Grid Light II</h1>
      <h2>
        Start turning off lights after 300ms in Stack order, once all are active
      </h2>
      <GridDashboard />
    </div>
  );
}
