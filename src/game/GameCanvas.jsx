import { useEffect, useRef } from "react";
import Phaser from "phaser";

import MainScene from "./scenes/MainScenes";
import gameConfig from "./config/gameConfig";

export default function GameCanvas() {
    const containerRef = useRef(null);

    useEffect(() => {
        const game = new Phaser.Game({
            ...gameConfig,
            parent: containerRef.current,
            scene: [MainScene],
        });

        return () => {
            game.destroy(true);
        };
    }, []);
  return <div ref={containerRef} className="game-canvas" />;
}
