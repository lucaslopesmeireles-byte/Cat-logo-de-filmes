// script.js (Corrigido)

// =================================================================
// === 🔑 CONFIGURAÇÃO DA API =======================================
// =================================================================
const API_KEY = '41a01132e259e374a052c63d67067377';
const SEARCH_BASE_URL = 'https://api.themoviedb.org/3/search/movie'; // CORRIGIDO
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w300'; // CORRIGIDO

// ... restante do código
// =================================================================
// === 🔍 ELEMENTOS DO DOM ==========================================
// =================================================================
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');
const messageElement = document.getElementById('message');

// =================================================================
// === 🛠️ CRIAÇÃO DO CARD DE FILME ==================================
// =================================================================
/**
 * Cria a string HTML de um card de filme a partir do objeto retornado pela API TMDB.
 * @param {object} filme - Dados do filme.
 * @returns {string} - HTML do card.
 */
function createMovieCard(filme) {

    // Pôster (fallback se não existir)
    const posterPath = filme.poster_path
        ? `${IMAGE_BASE_URL}${filme.poster_path}`
        : 'https://via.placeholder.com/200x300/CCCCCC/808080?text=Sem+Poster&#39';

    const descricao = filme.overview || 'Descrição não disponível.';
    const ano = filme.release_date ? filme.release_date.substring(0, 4) : 'N/A';
    const nota = filme.vote_average ? filme.vote_average.toFixed(1) : 'N/A';

    return `
        <div class="card-filme">
            <img src="${posterPath}" alt="Pôster de ${filme.title}" class="card-poster">

            <div class="card-conteudo">
                <h3 class="card-titulo">${filme.title}</h3>
                <p class="card-ano">Ano: ${ano}</p>
                <p class="card-nota">Avaliação: ⭐️ ${nota}/10</p>
                <p class="card-descricao">${descricao}</p>

                <a href="https://www.themoviedb.org/movie/${filme.id}"
                    target="_blank"
                    class="card-link">
                    Ver Detalhes (TMDB)
                </a>
            </div>
        </div>
    `;
}

// =================================================================
// === 🎬 BUSCA E RENDERIZAÇÃO ======================================
// =================================================================
async function searchAndRenderMovies() {

    const searchTerm = searchInput.value.trim();

    // Reset inicial
    resultsContainer.innerHTML = '';
    messageElement.style.display = 'block';

    if (searchTerm === '') {
        messageElement.textContent = 'Digite um termo de busca para encontrar filmes.';
        return;
    }

    messageElement.textContent = `Buscando filmes para "${searchTerm}"...`;

    try {

        const url = `${SEARCH_BASE_URL}?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&language=pt-BR`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status} - Verifique sua chave ou o limite de requisições.`);
        }

        const data = await response.json();
        const filmes = data.results;

        // Limpa mensagens
        resultsContainer.innerHTML = '';
        messageElement.style.display = 'none';

        // Se nenhum filme for encontrado
        if (filmes.length === 0) {
            resultsContainer.innerHTML = `
                <p class="mensagem-inicial" style="grid-column: 1 / -1;">
                    Nenhum filme encontrado com o título: "${searchTerm}"
                </p>
            `;
        } else {
            // Renderiza cards
            const cardsHTML = filmes.map(createMovieCard).join('');
            resultsContainer.innerHTML = cardsHTML;
        }

    } catch (error) {
        console.error("Erro ao buscar dados da API:", error);

        resultsContainer.innerHTML = `
            <p class="mensagem-inicial" style="grid-column: 1 / -1; color:red;">
                Erro ao carregar os filmes. ${error.message}
            </p>
        `;

        messageElement.style.display = 'none';
    }
}

// =================================================================
// === 👂 LISTENERS DE EVENTO =======================================
// =================================================================

// 1. Botão de busca
searchBtn.addEventListener('click', searchAndRenderMovies);

// 2. Enter no campo de texto
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchAndRenderMovies();
    }
});

// 3. Mensagem inicial ao carregar
document.addEventListener('DOMContentLoaded', () => {
    messageElement.textContent = 'Use a busca acima para encontrar seus filmes!';
});