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
  g.clear();
// La cheminée : briques, ombre, neige sur le dessus
g.fillStyle(0x9a3412).fillRect(0, 0, 70, 400);
g.fillStyle(0x7c2d12).fillRect(0, 0, 10, 400);
g.fillStyle(0xffffff).fillRect(0, 0, 70, 10);
g.generateTexture("cheminee", 70, 400);

g.clear();
g.fillStyle(0xffffff).fillCircle(3, 3, 3);
g.generateTexture("flocon", 6, 6);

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

this.add.particles(0, 0, "flocon", {
        x: { min: 0, max: 800 },
        y: -10,
        lifespan: 8000,
        speedY: { min: 30, max: 70 },
        speedX: { min: -15, max: 15 },
        scale: { min: 0.4, max: 1 },
        alpha: 0.8,
        frequency: 80,
    });

    // la neige au sol
    this.add.rectangle(400, 440, 800, 20, 0xffffff).setDepth(1);
 
    this.traineau = this.physics.add.sprite(200, 225, "traineau");
    this.traineau.body.setSize(40, 30);
    this.traineau.body.setAllowGravity(false);

    this.input.keyboard.on("keydown-SPACE", this.sauter, this);
    this.cheminees = this.physics.add.group({
        allowGravity: false,
        immovable: true,
    });

    this.input.on("pointerdown", this.sauter, this);

    this.texte = this.add.text(400, 20, "0", {
        fontSize: "32px", color: "#FFFFFF", fontStyle: "bold",
    }).setOrigin(0.5, 0).setDepth(2);

    this.physics.add.overlap(
    this.traineau, this.cheminees, this.terminer, null, this
    );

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

  this.time.addEvent({
  delay: 1500,
  loop: true,
  callback: this.ajouterCheminees,
  callbackScope: this,
});
this.ajouterCheminees();

}

ajouterCheminees() {
        if (this.finie) return;
        const trou = 160; // hauteur du passage
        const centre = Phaser.Math.Between(110, 320);
        const yHaut = centre - trou / 2;
        const yBas = centre + trou / 2;
        const haut = this.cheminees.create(850, yHaut, "cheminee");
        const bas = this.cheminees.create(850, yBas, "cheminee");
        haut.setOrigin(0, 1).setFlipY(true);
        bas.setOrigin(0, 0);
        haut.setVelocityX(-200);
        bas.setVelocityX(-200);
        haut.compte = true; // rapportera un point
    }
terminer() {
  if (this.finie) return;
  this.finie = true;
  this.physics.pause();
  this.traineau.setTint(0x64748b);

  this.add.text(400, 200, "Oh oh oh… Perdu !", {
    fontSize: "36px", color: "#F97316", fontStyle: "bold",
  }).setOrigin(0.5).setDepth(2);
  this.add.text(400, 245, "Espace pour rejouer", {fontSize: "16px", color: "#FFFFFF",
    }).setOrigin(0.5).setDepth(2);
    this.time.delayedCall(300, () => {
        this.input.keyboard.once("keydown-SPACE", () => {
        this.scene.restart();
        });
    });

}

 
  update() {
    const vitesse = this.traineau.body.velocity.y;
    this.traineau.angle = Phaser.Math.Clamp(vitesse / 8, -30, 60);

    this.cheminees.getChildren().forEach((c) => {
        if (c.compte && c.x + 70 < this.traineau.x) {
            c.compte = false;
            this.score += 1;
            this.texte.setText(this.score);
        }
        if (c.x < -80) c.destroy();
    });

    const y = this.traineau.y;
    if (y < 0 || y > 430) this.terminer();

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
