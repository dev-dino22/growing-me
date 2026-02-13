import { useCallback, useState } from "react";
import { Background, GameCanvas, Sprite } from "./domains/game";
import Layout from "./shared/components/Layout";

import thiefFemale from "./shared/assets/game/attackSpritesheets/thief-female.png";
import bgGrassField from "./shared/assets/game/backgrounds/bg-grass-field.png";

function App() {
  const [attacking, setAttacking] = useState(false);

  const handleAttack = () => {
    if (attacking) return;
    setAttacking(true);
  };

  const handleAnimationEnd = useCallback(() => {
    setAttacking(false);
  }, []);

  return (
    <Layout>
      <GameCanvas logicalWidth={640} logicalHeight={360} displayHeight={280}>
        <Background src={bgGrassField} />
        <Sprite
          id="hero"
          x={60}
          y={200}
          sheet={{
            src: thiefFemale,
            frameCount: 3,
            frameWidth: 128,
            frameHeight: 128,
            frameDuration: 0.2,
            loop: false,
          }}
          playing={attacking}
          onAnimationEnd={handleAnimationEnd}
          zIndex={2}
        />
      </GameCanvas>
      <div className="card">
        <button onClick={handleAttack}>Attack!</button>
      </div>
    </Layout>
  );
}

export default App;
