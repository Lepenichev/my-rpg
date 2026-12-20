import Phaser from "phaser";

export default class MainScene extends Phaser.Scene{
    constructor() {
        super("MainScene");

        this.player = null;
        this.playerSpeed = 200;
        this.keys = null;
    }

    create() {
        this.player = this.add.text(100, 100, "My RPG", {
            fontSize: "32px",
            color: "#ffffff",
        });

        this.keys = this.input.keyboard.addKeys({
            W: Phaser.Input.Keyboard.KeyCodes.W,
            A: Phaser.Input.Keyboard.KeyCodes.A,
            S: Phaser.Input.Keyboard.KeyCodes.S,
            D: Phaser.Input.Keyboard.KeyCodes.D,
        });
    }

    update(time, delta) {
        const direction = new Phaser.Math.Vector2(0, 0);

        if (this.keys.W.isDown) {
            direction.y -= 1;
        }
        if (this.keys.S.isDown) {
            direction.y += 1;
        }
        if (this.keys.A.isDown) {
            direction.x -= 1;
        }
        if (this.keys.D.isDown) {
            direction.x += 1;
        }
        direction.normalize();

        this.player.x += direction.x * this.playerSpeed * (delta / 1000);
        this.player.y += direction.y * this.playerSpeed * (delta / 1000);

        this.player.x = Phaser.Math.Clamp(this.player.x, 0, 800);
        this.player.y = Phaser.Math.Clamp(this.player.y, 0, 600);
    }
}