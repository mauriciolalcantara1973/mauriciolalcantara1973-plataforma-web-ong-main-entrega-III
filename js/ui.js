// js/ui.js

// Função para controlar o menu hambúrguer
function initMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinksMenu = document.getElementById('nav-links-menu');

    if (hamburgerBtn && navLinksMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navLinksMenu.classList.toggle('nav-active');
        });
    }
}

// Função para atualizar qual link está "ativo" na navegação
function updateActiveNav(path) {
    const navLinks = document.querySelectorAll('.nav-links a[data-link]');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        // Compara o href do link com o 'path' atual do roteador
        if (link.getAttribute('href') === path) {
            link.classList.add('active');
        }
    });
}

// Exportamos as funções para que outros módulos possam usá-las
export { initMobileMenu, updateActiveNav };