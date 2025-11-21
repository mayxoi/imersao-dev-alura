let dados = []; // feat: Inicializa a variável 'dados' como um array vazio para armazenar os dados dos filmes.
const cardContainer = document.querySelector('.card-container'); // feat: Seleciona o contêiner de cards do DOM.

/** // doc: Inicia um bloco de comentário para documentação da função.
 * Normaliza uma string, removendo acentos, pontuações e convertendo para minúsculas. // doc: Descreve o que a função 'normalizeText' faz.
 * @param {string} str A string para normalizar. // doc: Documenta o parâmetro 'str' como uma string a ser normalizada.
 * @returns {string} A string normalizada. // doc: Documenta que a função retorna a string já normalizada.
 */ // doc: Finaliza o bloco de comentário de documentação.
function normalizeText(str) { // feat: Define a função 'normalizeText' que recebe uma string como argumento.
    return str.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim(); // feat: Converte, normaliza, remove acentos e espaços extras da string.
}

async function carregarDados() { // feat: Define a função assíncrona 'carregarDados' para buscar os dados dos filmes.
    try { // feat: Inicia um bloco try-catch para tratamento de erros durante a busca de dados.
        const response = await fetch('./assets/data/movies.json'); // feat: Realiza uma requisição assíncrona para o arquivo JSON de filmes.
        if (!response.ok) { // fix: Verifica se a resposta da requisição não foi bem-sucedida (status diferente de 2xx).
            throw new Error('Erro ao carregar os dados dos filmes.'); // fix: Lança um novo erro se a requisição falhar.
        } // fix: Fecha o bloco da condição 'if'.
        dados = await response.json(); // feat: Converte a resposta da requisição para o formato JSON e armazena na variável 'dados'.
        exibirFilmes(dados); // feat: Chama a função 'exibirFilmes' passando os dados carregados como argumento.
    } catch (error) { // fix: Captura qualquer erro que ocorra no bloco 'try'.
        console.error(error); // fix: Exibe o erro capturado no console do navegador para depuração.
        cardContainer.innerHTML = '<p>Não foi possível carregar a lista de filmes.</p>'; // fix: Exibe uma mensagem de erro para o usuário no contêiner de cards.
    } // fix: Fecha o bloco 'catch'.
}

function exibirFilmes(filmes) { // feat: Define a função 'exibirFilmes' que recebe uma lista de filmes para exibir.
    cardContainer.innerHTML = '';  // feat: Limpa o conteúdo HTML do contêiner de cards antes de adicionar novos filmes.

    if (filmes.length === 0) { // feat: Verifica se a lista de filmes está vazia.
        cardContainer.innerHTML = '<p>Nenhum filme encontrado com este nome.</p>'; // feat: Exibe uma mensagem informando que nenhum filme foi encontrado.
        return; // feat: Interrompe a execução da função se não houver filmes.
    } // feat: Fecha o bloco da condição 'if'.

    // --- IntersectionObserver para animação de fade-in --- // style: Comentário explicando a seção de código do IntersectionObserver.
    const observer = new IntersectionObserver((entries, observer) => { // feat: Cria uma nova instância do IntersectionObserver para observar a visibilidade dos elementos.
        entries.forEach(entry => { // feat: Itera sobre cada 'entry' (elemento observado) que mudou de visibilidade.
            // Se o elemento (card) está visível na tela // style: Comentário explicando a condição a seguir.
            if (entry.isIntersecting) { // feat: Verifica se o elemento está atualmente visível na viewport.
                entry.target.classList.add('visible'); // style: Adiciona a classe 'visible' para aplicar a animação de fade-in.
                observer.unobserve(entry.target); // perf: Para de observar o elemento após a animação para otimizar o desempenho.
            } // feat: Fecha o bloco da condição 'if'.
        }); // feat: Fecha o loop 'forEach'.
    }, { // feat: Inicia o objeto de opções para o IntersectionObserver.
        rootMargin: '0px', // style: Define a margem ao redor do root (viewport) como 0.
        threshold: 0.1 // style: Define que o callback será acionado quando 10% do elemento estiver visível.
    }); // feat: Fecha a criação da instância do IntersectionObserver.

    filmes.forEach(filme => { // feat: Itera sobre cada objeto 'filme' na lista de filmes.
        const card = document.createElement('article'); // feat: Cria um novo elemento HTML '<article>' para o card do filme.
        card.className = 'card'; // style: Define a classe do elemento do card como 'card'.
        card.innerHTML = ` 
            <div class="card-content"> 
                <img src="${filme.imagem}" alt="Pôster do filme ${filme.nome}" loading="lazy"> 
                <div class="card-info"> 
                    <h2>${filme.nome}</h2> 
                    <p>${filme.ano}</p> 
                    <a href="${filme.link}" target="_blank">Saiba mais</a> 
                </div> 
            </div> 
            <div class="card-description"> 
                <p>${filme.descricao}</p> 
            </div> 
        `; // feat: Define o conteúdo HTML interno do card com os dados do filme.
        cardContainer.appendChild(card); // feat: Adiciona o card recém-criado ao contêiner de cards no DOM.

        // Começa a observar o card recém-criado // style: Comentário explicando a próxima linha de código.
        observer.observe(card); // feat: Inicia a observação do card recém-criado pelo IntersectionObserver.
    }); // feat: Fecha o loop 'forEach'.
}

async function iniciarPesquisa() { // feat: Define a função assíncrona 'iniciarPesquisa' para filtrar os filmes.
    const termoPesquisa = normalizeText(document.getElementById('search-input').value); // feat: Obtém e normaliza o valor do campo de busca.

    if (!termoPesquisa) { // feat: Verifica se o termo de pesquisa está vazio.
        exibirFilmes(dados); // feat: Se a busca estiver vazia, exibe todos os filmes novamente.
        return; // feat: Interrompe a execução da função.
    } // feat: Fecha o bloco da condição 'if'.

    const filmesFiltrados = dados.filter(filme => // feat: Filtra a lista de filmes 'dados'.
        normalizeText(filme.nome).includes(termoPesquisa) || // feat: Verifica se o nome original normalizado do filme inclui o termo de pesquisa.
        normalizeText(filme['nomeptbr']).includes(termoPesquisa) // feat: Verifica se o nome em português normalizado do filme inclui o termo de pesquisa.
    ); // feat: Fecha o método 'filter'.
    exibirFilmes(filmesFiltrados); // feat: Chama a função 'exibirFilmes' com a lista de filmes filtrados.
}

// Adiciona um listener para a tecla "Enter" no campo de busca // style: Comentário explicando a seção de código a seguir.
const searchInput = document.getElementById('search-input'); // feat: Seleciona o elemento de input da busca pelo seu ID.
if (searchInput) { // feat: Verifica se o elemento de busca foi encontrado no DOM.
    searchInput.addEventListener('keyup', function(event) { // feat: Adiciona um ouvinte de evento para a tecla pressionada no campo de busca.
        if (event.key === 'Enter') { // feat: Verifica se a tecla pressionada foi 'Enter'.
            iniciarPesquisa(); // feat: Chama a função 'iniciarPesquisa' se 'Enter' for pressionado.
        } // feat: Fecha o bloco da condição 'if'.
    }); // feat: Fecha o 'addEventListener'.

    const searchToggle = document.getElementById('search-toggle'); // feat: Seleciona o ícone de toggle da busca pelo seu ID.
    searchToggle.addEventListener('click', () => { // feat: Adiciona um ouvinte de evento de clique no ícone de toggle.
        const searchContainer = document.querySelector('.search-container'); // feat: Seleciona o contêiner da barra de busca.
        searchContainer.classList.toggle('active'); // feat: Adiciona ou remove a classe 'active' para mostrar/esconder a busca.
        if (searchContainer.classList.contains('active')) { // feat: Verifica se a barra de busca está ativa (visível).
            searchInput.focus(); // feat: Coloca o foco no campo de input da busca automaticamente.
        } // feat: Fecha o bloco da condição 'if'.
    }); // feat: Fecha o 'addEventListener'.
}

carregarDados(); // feat: Chama a função 'carregarDados' para iniciar o carregamento dos filmes ao carregar a página.

// --- Lógica para o botão "Voltar ao Topo" --- // style: Comentário explicando a seção de código do botão "Voltar ao Topo".

// Pega o botão do DOM // style: Comentário explicando a próxima linha.
const backToTopButton = document.getElementById("back-to-top-btn"); // feat: Seleciona o elemento do botão "Voltar ao Topo" pelo seu ID.

// Define a função que verifica a posição da rolagem // style: Comentário explicando a função 'scrollFunction'.
const scrollFunction = () => { // feat: Define a função 'scrollFunction' para controlar a visibilidade do botão.
  // Se o usuário rolou mais de 200px para baixo, mostra o botão // style: Comentário explicando a condição a seguir.
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) { // feat: Verifica se a página foi rolada mais de 200 pixels para baixo.
    backToTopButton.classList.add("show"); // style: Adiciona a classe 'show' para tornar o botão visível.
  } else { // feat: Caso contrário (se a rolagem for menor que 200px).
    // Caso contrário, esconde o botão // style: Comentário explicando a ação.
    backToTopButton.classList.remove("show"); // style: Remove a classe 'show' para esconder o botão.
  } // feat: Fecha o bloco if-else.
}; // feat: Fecha a definição da função 'scrollFunction'.

// Define a função que rola a página para o topo // style: Comentário explicando a função 'scrollToTop'.
const scrollToTop = () => { // feat: Define a função 'scrollToTop' para rolar a página para o início.
  window.scrollTo({ // feat: Usa o método 'scrollTo' do objeto window.
    top: 0, // feat: Define a posição de rolagem vertical para 0 (topo da página).
    behavior: "smooth" // style: Define o comportamento da rolagem como 'suave' para uma animação.
  }); // feat: Fecha o objeto de opções do 'scrollTo'.
}; // feat: Fecha a definição da função 'scrollToTop'.

// Adiciona um ouvinte de evento de rolagem na janela // style: Comentário explicando a próxima linha.
window.onscroll = () => scrollFunction(); // feat: Atribui a 'scrollFunction' ao evento 'onscroll' da janela, para ser chamada a cada rolagem.

// Adiciona um ouvinte de evento de clique no botão // style: Comentário explicando a próxima linha.
backToTopButton.onclick = () => scrollToTop(); // feat: Atribui a 'scrollToTop' ao evento 'onclick' do botão, para rolar para o topo ao ser clicado.