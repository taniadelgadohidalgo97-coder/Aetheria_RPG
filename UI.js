// UI.js

const DOM = {
    logPanel: document.getElementById('game-log'),
    controls: document.getElementById('controls'),
    // ... otros IDs de elementos ...
};

export default class UI {
    
    static updatePlayerStats(player) {
        const pPct = (player.hp / player.maxHp) * 100;
        document.getElementById('player-hp').innerText = Math.max(0, player.hp);
        document.getElementById('player-max-hp').innerText = player.maxHp;
        document.getElementById('player-hp-bar').style.width = `${Math.max(0, pPct)}%`;
        
        // Actualizar Nivel/XP
        document.getElementById('level-display').innerText = player.level;
        const xpPct = (player.xp / player.xpNeeded) * 100;
        document.getElementById('xp-bar-fill').style.width = `${xpPct}%`;
        
        // Actualizar el modelo visual del jugador basado en la clase/equipamiento
        document.getElementById('player-model').innerText = player.classConfig.modelIcon || '🧑';
    }

    static updateEnemyStats(enemy) {
        // Solo actualizar si el enemigo existe
        if (enemy) {
            const ePct = (enemy.hp / enemy.maxHp) * 100;
            document.getElementById('enemy-name').innerText = enemy.name;
            document.getElementById('enemy-hp').innerText = Math.max(0, enemy.hp);
            document.getElementById('enemy-element').innerText = enemy.elementIcon;
            document.getElementById('enemy-hp-bar').style.width = `${Math.max(0, ePct)}%`;
            document.getElementById('enemy-model').innerText = enemy.modelIcon;
        } else {
            document.getElementById('enemy-name').innerText = '---';
        }
    }

    // Crea los botones de ataque dinámicamente
    static renderControls(elementalAttacks, handler) {
        DOM.controls.innerHTML = ''; // Limpiar
        
        // Botones de Ataque Elemental
        Object.keys(elementalAttacks).forEach(element => {
            const button = document.createElement('button');
            button.innerText = `${elementalAttacks[element].icon} ${element.charAt(0).toUpperCase() + element.slice(1)}`;
            button.onclick = () => handler('attack', element);
            DOM.controls.appendChild(button);
        });
        
        // Botón de Curación
        const healButton = document.createElement('button');
        healButton.innerText = '🧪 Poción Curativa';
        healButton.style.gridColumn = 'span 2';
        healButton.onclick = () => handler('heal');
        DOM.controls.appendChild(healButton);
    }
    
    // Añade entradas al log de combate
    static log(message, type) {
        const entry = document.createElement('div');
        entry.className = `log-entry log-${type}`; // log-sys, log-dmg, log-heal
        entry.innerText = `> ${message}`;
        if (DOM.logPanel) {
            // Usar prepend para que los mensajes nuevos aparezcan arriba
            DOM.logPanel.prepend(entry);
        }
    }
    
    // Maneja la animación CSS
    static animate(elementId, className) {
        const el = document.getElementById(elementId);
        el.classList.remove(className);
        // Truco para forzar el reinicio de la animación
        void el.offsetWidth; 
        el.classList.add(className);
        // Limpiar la animación después de un tiempo si es persistente
        setTimeout(() => el.classList.remove(className), 800);
    }

    static switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    // ... más métodos de UI (inventario, game over, etc.)
}
