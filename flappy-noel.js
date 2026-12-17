"use strict";
 
class NoelScene extends Phaser.Scene {
  constructor() {
    super("noel");
  }
 creerTextures() {
  const g = this.add.graphics();
  // Le Père Noël : barbe, visage, bonnet
  g.fillStyle(0xffffff).fillCircle(30, 15, 6);
  g.fillStyle(0xfcd9b6).fillCircle(30, 11, 5);
  g.fillStyle(0xdc2626).fillTriangle(24, 8, 36, 8, 32, 0);
  // Le traîneau : caisse rouge, bord blanc, patin doré
  g.fillStyle(0xdc2626).fillRoundedRect(0, 18, 44, 14, 5);
  g.fillStyle(0xffffff).fillRect(0, 18, 44, 3);
  g.fillStyle(0xfacc15).fillRect(2, 34, 44, 3);
  g.generateTexture("traineau", 48, 38);
  g.destroy();
}

  create() {
    this.consigne = this.add.text(400, 300,
        "Espace ou clic pour décoller",
        { fontSize: "18px", color: "#FFFFFF" }
    ).setOrigin(0.5).setDepth(2);

    this.score = 0;
    this.finie = false;
    this.demarre = false;
    this.creerTextures();

    // la neige au sol
    this.add.rectangle(400, 440, 800, 20, 0xffffff).setDepth(1);
 
    this.traineau = this.physics.add.sprite(200, 225, "traineau");
    this.traineau.body.setSize(40, 30);
    this.traineau.body.setAllowGravity(false);

    this.input.keyboard.on("keydown-SPACE", this.sauter, this);
    this.input.on("pointerdown", this.sauter, this);

  }

  
sauter() {
  if (this.finie) return;
  if (!this.demarre) this.demarrer();
  this.traineau.setVelocityY(-330);
}
 
demarrer() {
  this.demarre = true;
  this.consigne.destroy();
  this.traineau.body.setAllowGravity(true);
}


 
  update() {
  }
}
 
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  parent: "jeu",
  backgroundColor: "#0B1E3F",
  physics: {
    default: "arcade",
    arcade: { gravity: { y: 900 }, debug: false },
  },
  scene: [NoelScene],
};
new Phaser.Game(config);
