// js/router.js
import { updateActiveNav } from './ui.js';
import { initFormValidation } from './validation.js';

// 1. Definição das Rotas (Nossos "templates")
const routes = {
    '/': 'pages/inicio.html',
    '/projetos': 'pages/projetos.html',
    '/cadastro': 'pages/cadastro.html',
};

// 2. Onde o conteúdo será carregado
const contentContainer = document.getElementById('app-content');

// 3. Função para carregar o conteúdo da página
async function loadPage(path) {
    // Encontra o arquivo HTML correto, ou usa a rota '/' como padrão
    const file = routes[path] || routes['/'];
    
    try {
        const response = await fetch(file);
        if (!response.ok) throw new Error('Página não encontrada');
        
        const html = await response.text();
        contentContainer.innerHTML = html;
        
        // ATIVA AS FUNÇÕES ESPECÍFICAS DA PÁGINA
        // Isso é crucial. O JS deve rodar DEPOIS que o HTML for injetado.
        if (path === '/cadastro') {
            initFormValidation('form-voluntario');
        }
        
        // Atualiza o link 'ativo' no menu
        updateActiveNav(path);

    } catch (error) {
        console.error('Erro ao carregar a página:', error);
        contentContainer.innerHTML = '<h2>Erro 404 - Página não encontrada</h2>';
    }
}

// 4. Função para navegar (chamada pelos links)
function navigate(e) {
    // Verifica se o clique foi num link com 'data-link'
    const link = e.target.closest('a[data-link]');
    
    if (link) {
        e.preventDefault(); // Impede a navegação padrão
        const path = link.getAttribute('href');
        
        // Atualiza a URL na barra do navegador
        window.history.pushState({}, '', path);
        
        // Carrega o conteúdo da nova página
        loadPage(path);
    }
}

// 5. Função de inicialização do roteador
function initRouter() {
    // Ouve cliques no documento inteiro (delegação de evento)
    document.addEventListener('click', navigate);

    // Ouve o botão "voltar/avançar" do navegador
    window.addEventListener('popstate', () => {
        loadPage(window.location.pathname);
    });

    // Carrega a página inicial quando o site é aberto
    loadPage(window.location.pathname);
}

// Exporta a função de inicialização
export { initRouter };