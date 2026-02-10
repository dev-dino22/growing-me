import { useState } from "react";
import Canvas from "./shared/components/Canvas";
import Layout from "./shared/components/Layout";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Layout>
      <Canvas />
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </Layout>
  );
}

export default App;
