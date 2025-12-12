// Player.js
import Entity from './Entity.js';
import LootSystem from './LootSystem.js';
import UI from '../UI.js'; 

export default class Player extends Entity {
    constructor(baseHp, classConfig, elementData) {
        const maxHp = Math.floor(baseHp * classConfig.baseStats.hp);
        const baseDamage = Math.floor(window.game.data.config.startDamage * classConfig.baseStats.dmgBonus);
        const defense = 0; 

        super(maxHp, maxHp, 1, classConfig.defaultElement, baseDamage, defense);
        
        this.classConfig = classConfig;
        this.xp = 0;
        this.xpNeeded = window.game.data.config.xpToLevelUp;
        this.baseCritChance = window.game.data.config.critBaseChance;
        this.inventory = new LootSystem();
        this.elementalAttacks = elementData; 
    }

    getAttackValue() {
        let totalDmg = this.baseDamage;
        const weapon = this.inventory.equipment.weapon;
        if (weapon) {
            totalDmg += weapon.stats.attack;
        }
        return totalDmg;
    }

    getCritChance() {
        let chance = this.baseCritChance;
        const weapon = this.inventory.equipment.weapon;
        if (weapon && weapon.stats.critChance) {
            chance += weapon.stats.critChance;
        }
        return chance;
    }

    gainXp(amount, baseXP) {
        this.xp += amount;
        if (this.xp >= this.xpNeeded) {
            this.levelUp(baseXP);
        }
    }

    levelUp(baseXP) {
        const config = window.game.data.config;
        this.level++;
        this.xp = this.xp - this.xpNeeded; 
        this.xpNeeded = baseXP * this.level; 
        
        this.maxHp += config.levelUpHpBonus;
        this.hp = this.maxHp;
        this.baseDamage += config.levelUpDmgBonus;

        UI.log(`🆙 ¡Felicidades! ${this.classConfig.name} subió a Nivel ${this.level}.`, "heal");
    }
}
