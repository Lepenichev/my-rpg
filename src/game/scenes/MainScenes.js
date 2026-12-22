import Phaser from "phaser";

export default class MainScene extends Phaser.Scene{
    constructor() {
        super("MainScene");

        this.player = null;
        this.playerSpeed = 200;
        this.keys = null;
        this.currentAnimation = null;
        this.lastDirection = 'down';
        this.facingDirection = 'down';
    }

    changeAnimation(animationKey) {
        if (this.currentAnimation === animationKey) {
            return;
        }

        this.currentAnimation = animationKey;
        this.player.play(animationKey);
    }

    create() {
        this.player = this.add.sprite(100, 100, "knight-idle-down");

        this.keys = this.input.keyboard.addKeys({
            W: Phaser.Input.Keyboard.KeyCodes.W,
            A: Phaser.Input.Keyboard.KeyCodes.A,
            S: Phaser.Input.Keyboard.KeyCodes.S,
            D: Phaser.Input.Keyboard.KeyCodes.D,
        });

        this.anims.create({
            key: 'knight-idle-down',
            frames: this.anims.generateFrameNumbers('knight-idle-down', {
                start: 0,
                end: 3,
            }),
            frameRate: 4,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-idle-up',
            frames: this.anims.generateFrameNumbers('knight-idle-up', {
                start: 0,
                end: 3,
            }),
            frameRate: 4,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-idle-right',
            frames: this.anims.generateFrameNumbers('knight-idle-right', {
                start: 0,
                end: 3,
            }),
            frameRate: 4,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-idle-left',
            frames: this.anims.generateFrameNumbers('knight-idle-left', {
                start: 0,
                end: 3,
            }),
            frameRate: 4,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-walk-down',
            frames: this.anims.generateFrameNumbers('knight-walk-down', {
                start: 0,
                end: 3,
            }),
            frameRate: 8,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-walk-up',
            frames: this.anims.generateFrameNumbers('knight-walk-up', {
                start: 0,
                end: 3,
            }),
            frameRate: 8,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-walk-right',
            frames: this.anims.generateFrameNumbers('knight-walk-right', {
                start: 0,
                end: 3,
            }),
            frameRate: 8,
            repeat: -1,
        });

        this.anims.create({
            key: 'knight-walk-left',
            frames: this.anims.generateFrameNumbers('knight-walk-left', {
                start: 0,
                end: 3,
            }),
            frameRate: 8,
            repeat: -1,
        });

        this.changeAnimation('knight-idle-down');
    }

    update(time, delta) {
        const direction = new Phaser.Math.Vector2(0, 0);
        const pointer = this.input.activePointer;

        const dx = pointer.worldX - this.player.x;
        const dy = pointer.worldY - this.player.y;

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

        this.player.x = Phaser.Math.Clamp(
            this.player.x, 
            this.player.width / 2, 
            800 - this.player.width / 2
        );
        this.player.y = Phaser.Math.Clamp(
            this.player.y, 
            this.player.height / 2, 
            600 - this.player.height / 2
        );

        if (direction.y < 0) {
            this.lastDirection = 'up';
        } else if (direction.y > 0) {
            this.lastDirection = 'down';
        } else if (direction.x > 0) {
            this.lastDirection = 'right';
        } else if (direction.x < 0) {
            this.lastDirection = 'left';
        }

        if (direction.length() === 0) {
            if (Math.abs(dx) > Math.abs(dy)) {
                if (dx > 0) {
                    this.facingDirection = 'right';
                } else {
                    this.facingDirection = 'left';
                }
            } else {
                if (dy > 0) {
                    this.facingDirection = 'down';
                } else {
                    this.facingDirection = 'up';
                }
            }
        }

        if (direction.length() > 0) {
            this.changeAnimation(`knight-walk-${this.lastDirection}`);
        } else {
            this.changeAnimation(`knight-idle-${this.facingDirection}`);
        }
    }

    preload() {
        this.load.spritesheet(
            'knight-idle-down',
            '/assets/sprites/player/knight_idle_down.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-idle-up',
            '/assets/sprites/player/knight_idle_up.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-idle-right',
            '/assets/sprites/player/knight_idle_right.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-idle-left',
            '/assets/sprites/player/knight_idle_left.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-walk-down',
            '/assets/sprites/player/knight_walk_down.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-walk-up',
            '/assets/sprites/player/knight_walk_up.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-walk-right',
            '/assets/sprites/player/knight_walk_right.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );

        this.load.spritesheet(
            'knight-walk-left',
            '/assets/sprites/player/knight_walk_left.png',
            {
                frameWidth: 32,
                frameHeight: 32,
            }
        );
    }
}