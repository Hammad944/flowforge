import { useEffect, useState } from "react";
import { ApiHealth } from "@flowforge/shared";
import axios from "axios";

function App() {
  const [health, setHealth] = useState<ApiHealth | null>(null);

  useEffect(() => {
    axios.get<ApiHealth>("http://localhost:4000/health").then(res => {
      setHealth(res.data);
    });
  }, []);

  return (
    <div>
      <h1>Backend Health</h1>
      {health && (
        <pre>{JSON.stringify(health, null, 2)}</pre>
      )}
    </div>
  );
}

export default App;
