// Entity.js

/**
 * Clase base para todas las entidades que combaten (Jugador y Enemigo).
 * Esto aumenta las líneas de código de forma útil y profesional.
 */
export default class Entity {
    constructor(hp, maxHp, level, element, baseDamage, defense = 0) {
        this.hp = hp;
        this.maxHp = maxHp;
        this.level = level;
        this.element = element;
        this.baseDamage = baseDamage;
        this.defense = defense;
        this.isAlive = true;
    }

    takeDamage(amount) {
        // Reducción simple de daño por defensa (se puede mejorar en Combat.js)
        const mitigatedDamage = Math.max(0, amount - this.defense);
        this.hp -= mitigatedDamage;
        if (this.hp <= 0) {
            this.hp = 0;
            this.isAlive = false;
        }
        return mitigatedDamage;
    }

    heal(amount) {
        this.hp = Math.min(this.hp + amount, this.maxHp);
    }

    // Método para obtener el total de ataque base (será extendido por Player)
    getAttackValue() {
        return this.baseDamage;
    }

    // Método para obtener el icono elemental (Depende de data.elements)
    getElementIcon(dataElements) {
        return dataElements[this.element] ? dataElements[this.element].icon : '❓';
    }
}
