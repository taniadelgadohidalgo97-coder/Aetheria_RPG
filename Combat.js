// sCombat.js

export default class Combat {
    /**
     * Calcula el daño del jugador al enemigo.
     * @param {Player} player - La instancia del jugador.
     * @param {Enemy} enemy - La instancia del enemigo.
     * @param {string} chosenElement - El elemento del ataque.
     * @param {Object} elementData - Datos de las reglas elementales.
     */
    static calculateDamage(player, enemy, chosenElement, elementData) {
        const enemyElement = enemy.element;
        const rules = elementData[chosenElement];
        
        // 1. Multiplicador Elemental
        let multiplier = 1;
        let effectiveness = "Normal";

        if (rules.strength === enemyElement) {
            multiplier = 2.0; 
            effectiveness = "¡Super efectivo!";
        } else if (rules.weakness === enemyElement) {
            multiplier = 0.5; 
            effectiveness = "No muy efectivo...";
        }

        // 2. Daño Base (incluye el bono de la clase y el arma equipada)
        const baseDmg = player.getAttackValue(); 
        let totalDmg = baseDmg * multiplier;

        // 3. Probabilidad Crítica (Mi Mejora)
        const critChance = player.getCritChance(); // Obtiene chance base + bono de loot
        let isCrit = false;
        if (Math.random() < critChance) {
            isCrit = true;
            totalDmg *= 1.5; // Multiplicador crítico (150% de daño)
        }
        
        // 4. Variación de Daño (para realismo)
        totalDmg *= (0.95 + Math.random() * 0.1); // +/- 5%

        return {
            damage: Math.floor(totalDmg),
            isCrit: isCrit,
            effectiveness: effectiveness
        };
    }

    // Cálculo del daño del enemigo (simplificado)
    static calculateEnemyDamage(enemy) {
        // El enemigo siempre tiene una pequeña variación
        const finalDmg = Math.floor(enemy.baseDamage * (0.9 + Math.random() * 0.2));
        return finalDmg;
    }
}
