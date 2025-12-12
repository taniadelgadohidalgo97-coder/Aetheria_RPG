// scripts/game.js
import DataLoader from './DataLoader.js';
import Player from './Player.js';
import Enemy from './Enemy.js';
import UI from './UI.js';
import Combat from './Combat.js';

class Game {
    constructor() {
        this.data = {};
        this.player = null;
        this.currentEnemy = null;
        this.isTurn = false;
        this.selectedClass = null;
    }

    async init() {
        // Cargar todos los archivos JSON de configuración
        this.data = await DataLoader.loadAll(['config', 'elements', 'classes', 'enemies', 'loot']);
        
        UI.initClassSelector(this.data.classes, this.handleClassSelection.bind(this), this.startGame.bind(this));
        
        // PWA setup (optional, but professional)
        if ('ServiceWorker' in navigator && this.data.config.pwaEnabled) {
             // Logic inside SrviceWorker.js
        }
    }
    
    handleClassSelection(className) {
        this.selectedClass = className;
        // UI.updateClassDescription(this.data.classes[className].desc);
    }

    startGame() {
        if (!this.selectedClass) return;

        // Inicializar Jugador
        this.player = new Player(this.data.config.startHp, this.data.classes[this.selectedClass], this.data.elements);
        
        UI.switchScreen('battle-screen');
        UI.updatePlayerStats(this.player);
        UI.renderControls(this.player.elementalAttacks, this.handlePlayerAction.bind(this));
        
        this.spawnEnemy();
        this.isTurn = true;
    }

    spawnEnemy() {
        // Lógica de escalado de dificultad usando this.player.level
        const template = this.data.enemies[Math.floor(Math.random() * this.data.enemies.length)];
        this.currentEnemy = new Enemy(template, this.player.level);
        
        UI.log(`⚠️ ${this.currentEnemy.name} aparece!`, "sys");
        UI.updateEnemyStats(this.currentEnemy);
    }

    async handlePlayerAction(type, elementOrLootId) {
        if (!this.isTurn || this.player.hp <= 0) return;
        this.isTurn = false;

        if (type === 'attack') {
            await this.handleAttack(elementOrLootId);
        } else if (type === 'heal') {
            this.player.heal(this.data.config.healAmount);
            UI.log(`Te curaste ${this.data.config.healAmount} HP.`, "heal");
            UI.updatePlayerStats(this.player);
        }

        if (this.currentEnemy.hp > 0) {
            setTimeout(() => this.enemyTurn(), 1200);
        }
    }

    async handleAttack(chosenElement) {
        // 1. Animación de Ataque (Mejora visual)
        UI.animate('player-model', `attack-anim-${chosenElement}`);
        
        // 2. Cálculo de Daño con el módulo Combat
        const { damage, isCrit, effectiveness } = Combat.calculateDamage(
            this.player, 
            this.currentEnemy, 
            chosenElement, 
            this.data.elements
        );

        this.currentEnemy.takeDamage(damage);

        // 3. Animación de Golpe
        UI.animate('enemy-model', 'hit-anim');

        // 4. Log del Combate
        UI.log(`Lanzas ${chosenElement}: ${damage} de daño. (${effectiveness}) ${isCrit ? '¡CRÍTICO!' : ''}`, "dmg");
        UI.updateEnemyStats(this.currentEnemy);

        if (this.currentEnemy.hp <= 0) {
            await this.handleVictory();
        }
    }

    async enemyTurn() {
        // 1. Animación de Ataque del Enemigo
        UI.animate('enemy-model', `attack-anim-${this.currentEnemy.element}`);

        // 2. Cálculo de Daño simple del enemigo
        const damage = Combat.calculateEnemyDamage(this.currentEnemy);
        this.player.takeDamage(damage);
        
        // 3. Animación de Golpe
        UI.animate('player-model', 'hit-anim');
        
        UI.log(`El ${this.currentEnemy.name} ataca: recibes ${damage} de daño.`, "dmg");
        UI.updatePlayerStats(this.player);

        if (this.player.hp <= 0) {
            UI.log("💀 Has sido derrotado...", "dmg");
            UI.showGameOver();
        } else {
            this.isTurn = true;
        }
    }

    async handleVictory() {
        UI.log(`🏆 Derrotaste a ${this.currentEnemy.name}! Ganaste ${this.currentEnemy.xp} XP.`, "sys");
        
        // **NUEVO:** Sistema de Loot
        const lootDrop = this.currentEnemy.dropLoot(this.data.loot);
        if (lootDrop) {
            this.player.inventory.addItem(lootDrop);
            UI.log(`✨ ¡Encontraste: ${lootDrop.name}!`, "sys");
            UI.updateInventory(this.player.inventory);
        }
        
        this.player.gainXp(this.currentEnemy.xp, this.data.config.xpToLevelUp);
        UI.updatePlayerStats(this.player);

        // El Player.js manejará el Level Up.

        setTimeout(() => this.spawnEnemy(), 2500);
        this.isTurn = true;
    }
}

window.game = new Game();
window.onload = () => window.game.init();
