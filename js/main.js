// js/main.js
import { initMobileMenu } from './ui.js';
import { initRouter } from './router.js';

// Garante que o DOM está pronto
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os componentes globais (que estão no index.html)
    initMobileMenu();
    
    // Inicializa o roteador (que vai cuidar de carregar as páginas)
    initRouter();
});