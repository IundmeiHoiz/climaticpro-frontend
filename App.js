import React, { useState, useEffect } from "react";
import { getCustomers, getPlants, addStamp } from "./api";

function App() {
  const [customers, setCustomers] = useState([]);
  const [plants, setPlants] = useState([]);
  const [stamps, setStamps] = useState([]);

  useEffect(() => {
    getCustomers().then(setCustomers);
    getPlants().then(setPlants);
  }, []);

  const handleStamp = (action) => {
    addStamp("Techniker A", action).then((res) => {
      setStamps([...stamps, res]);
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>ClimaticPro Demo</h1>

      <h2>Kunden</h2>
      <ul>
        {customers.map(c => <li key={c.id}>{c.name} – {c.address}</li>)}
      </ul>

      <h2>Anlagen</h2>
      <ul>
        {plants.map(p => <li key={p.id}>{p.type} @ {p.location}</li>)}
      </ul>

      <h2>Stempeln</h2>
      <button onClick={() => handleStamp("Start")}>Start</button>
      <button onClick={() => handleStamp("Stop")}>Stop</button>
      <ul>
        {stamps.map(s => <li key={s.id}>{s.employee} – {s.action} – {s.timestamp}</li>)}
      </ul>
    </div>
  );
}

export default App;
