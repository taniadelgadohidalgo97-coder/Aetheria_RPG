// Enemy.js
import Entity from './Entity.js';
import LootSystem from './LootSystem.js';

export default class Enemy extends Entity {
    constructor(template, playerLevel) {
        const scale = 1 + (playerLevel * 0.2); // El enemigo escala con el nivel del jugador

        const hp = Math.floor(template.hpBase * scale);
        const damage = Math.floor(template.dmgBase * scale);
        const defense = Math.floor((template.hpBase / 10) * scale); 
        const xp = Math.floor(template.xpDrop * scale);

        super(hp, hp, playerLevel, template.element, damage, defense);
        
        this.name = template.name;
        this.xp = xp;
        this.attackName = template.attackName;
        this.lootChance = template.lootChance;
        this.modelIcon = template.modelIcon;
        this.elementIcon = this.getElementIcon(window.game.data.elements);
    }

    dropLoot(lootConfig) {
        return LootSystem.checkDrop(this.level, lootConfig.loot);
    }
}
