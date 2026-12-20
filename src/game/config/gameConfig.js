import Phaser from "phaser";

const gameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#202020",
    physics: {
        default: "arcade",
        arcade: {
            debug: true,
        },
    },
};

export default gameConfig;