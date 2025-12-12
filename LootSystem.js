// LootSystem.js

export default class LootSystem {
    constructor() {
        this.inventory = [];
        this.equipment = { weapon: null, armor: null };
    }

    addItem(item) {
        this.inventory.push(item);
    }
    
    // Función para equipar (actualizará las estadísticas del jugador)
    equipItem(item) {
        if (this.inventory.includes(item)) {
            const slot = item.type.toLowerCase(); // 'weapon' o 'armor'
            if (this.equipment[slot]) {
                this.inventory.push(this.equipment[slot]); // Devuelve el objeto anterior al inventario
            }
            this.equipment[slot] = item;
            this.inventory = this.inventory.filter(i => i !== item); // Elimina del inventario
            // Aquí se debería notificar al Player para actualizar sus stats
            return true;
        }
        return false;
    }

    // Método estático para que el Enemigo decida si deja botín
    static checkDrop(enemyLevel, lootConfig) {
        const dropChance = Math.min(0.5, 0.1 + (enemyLevel * 0.05)); // Chance aumenta con el nivel
        
        if (Math.random() < dropChance) {
            // Filtrar loot disponible por nivel
            const availableLoot = lootConfig.filter(l => l.minLevel <= enemyLevel);
            
            if (availableLoot.length === 0) return null;
            
            // Elegir un objeto aleatorio
            const chosenItem = availableLoot[Math.floor(Math.random() * availableLoot.length)];
            
            // Devolver una copia del objeto (para que cada botín sea único)
            return { 
                ...chosenItem, 
                id: Date.now() + Math.random(), // ID único
            };
        }
        return null;
    }
}
