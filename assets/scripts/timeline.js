document.addEventListener('DOMContentLoaded', () => { // feat: Adiciona um ouvinte de evento que executa o código quando o DOM está totalmente carregado.
    let todosOsFilmes = []; // feat: Inicializa a variável 'todosOsFilmes' como um array vazio para armazenar os dados dos filmes.
    const timelineContainer = document.querySelector('.timeline-container'); // feat: Seleciona o contêiner da linha do tempo no DOM.

    function normalizeText(str) { // feat: Define a função 'normalizeText' que recebe uma string como argumento.
        return str.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim(); // feat: Converte, normaliza, remove acentos e espaços extras da string.
    }

    async function carregarDados() { // feat: Define a função assíncrona 'carregarDados' para buscar os dados dos filmes.
        try { // feat: Inicia um bloco try-catch para tratamento de erros durante a busca de dados.
            const response = await fetch('./assets/data/movies.json'); // feat: Realiza uma requisição assíncrona para o arquivo JSON de filmes.
            if (!response.ok) { // fix: Verifica se a resposta da requisição não foi bem-sucedida (status diferente de 2xx).
                throw new Error('Erro ao carregar os dados dos filmes.'); // fix: Lança um novo erro se a requisição falhar.
            } // fix: Fecha o bloco da condição 'if'.
            todosOsFilmes = await response.json(); // feat: Converte a resposta da requisição para o formato JSON e armazena na variável 'todosOsFilmes'.
            todosOsFilmes.sort((a, b) => a.ano - b.ano); // feat: Ordena a lista de filmes em ordem crescente pelo ano de lançamento.
            exibirTimeline(todosOsFilmes); // feat: Chama a função 'exibirTimeline' passando os dados carregados e ordenados.
        } catch (error) { // fix: Captura qualquer erro que ocorra no bloco 'try'.
            console.error(error); // fix: Exibe o erro capturado no console do navegador para depuração.
            timelineContainer.innerHTML = '<p>Não foi possível carregar a linha do tempo.</p>'; // fix: Exibe uma mensagem de erro para o usuário no contêiner da timeline.
        } // fix: Fecha o bloco 'catch'.
    }

    function exibirTimeline(filmes) { // feat: Define a função 'exibirTimeline' que recebe uma lista de filmes para exibir.
        timelineContainer.innerHTML = ''; // feat: Limpa o conteúdo HTML do contêiner da timeline antes de adicionar novos elementos.

        if (filmes.length === 0) { // feat: Verifica se a lista de filmes está vazia.
            timelineContainer.innerHTML = '<p class="not-found">Nenhum filme encontrado com este nome.</p>'; // feat: Exibe uma mensagem informando que nenhum filme foi encontrado.
            return; // feat: Interrompe a execução da função se não houver filmes.
        } // feat: Fecha o bloco da condição 'if'.

        const filmesPorAno = filmes.reduce((acc, filme) => { // feat: Agrupa os filmes por ano usando o método 'reduce'.
            const ano = filme.ano; // feat: Obtém o ano do filme atual.
            if (!acc[ano]) { // feat: Verifica se ainda não existe uma entrada para este ano no acumulador.
                acc[ano] = []; // feat: Se não existir, cria um array vazio para esse ano.
            } // feat: Fecha o bloco da condição 'if'.
            acc[ano].push(filme); // feat: Adiciona o filme atual ao array correspondente ao seu ano.
            return acc; // feat: Retorna o acumulador para a próxima iteração.
        }, {}); // feat: Inicia o 'reduce' com um objeto vazio como valor inicial do acumulador.

        for (const ano in filmesPorAno) { // feat: Itera sobre cada ano (chave) no objeto 'filmesPorAno'.
            const anoDiv = document.createElement('div'); // feat: Cria um novo elemento 'div' para agrupar os filmes de um ano.
            anoDiv.className = 'timeline-year'; // style: Define a classe do elemento como 'timeline-year'.
            anoDiv.innerHTML = `<h3 class="year-title">${ano}</h3>`; // feat: Define o conteúdo HTML da div do ano, incluindo um título com o ano.

            const filmesList = document.createElement('div'); // feat: Cria um novo elemento 'div' para a lista de filmes daquele ano.
            filmesList.className = 'movies-list'; // style: Define a classe do elemento como 'movies-list'.

            filmesPorAno[ano].forEach(filme => { // feat: Itera sobre cada filme dentro do grupo do ano atual.
                const filmeDiv = document.createElement('div'); // feat: Cria um novo elemento 'div' para cada filme individual.
                filmeDiv.className = 'timeline-movie'; // style: Define a classe do elemento como 'timeline-movie'.
                filmeDiv.innerHTML = ` 
                    <img src="${filme.imagem}" alt="Pôster de ${filme.nome}" loading="lazy"> 
                    <h4>${filme.nome}</h4> 
                `; // feat: Define o conteúdo HTML da div do filme com sua imagem e nome.
                filmesList.appendChild(filmeDiv); // feat: Adiciona a div do filme à lista de filmes do ano.
            }); // feat: Fecha o loop 'forEach' dos filmes.

            anoDiv.appendChild(filmesList); // feat: Adiciona a lista de filmes completa à div principal do ano.
            timelineContainer.appendChild(anoDiv); // feat: Adiciona a div do ano ao contêiner principal da timeline no DOM.
        } // feat: Fecha o loop 'for...in' dos anos.
    }

    function iniciarPesquisa() { // feat: Define a função 'iniciarPesquisa' para filtrar os filmes na timeline.
        const termoPesquisa = normalizeText(document.getElementById('search-input').value); // feat: Obtém e normaliza o valor do campo de busca.

        if (!termoPesquisa) { // feat: Verifica se o termo de pesquisa está vazio.
            exibirTimeline(todosOsFilmes); // feat: Se a busca estiver vazia, exibe a timeline com todos os filmes.
            return; // feat: Interrompe a execução da função.
        } // feat: Fecha o bloco da condição 'if'.

        const filmesFiltrados = todosOsFilmes.filter(filme => // feat: Filtra a lista completa de filmes 'todosOsFilmes'.
            normalizeText(filme.nome).includes(termoPesquisa) || // feat: Verifica se o nome original normalizado do filme inclui o termo de pesquisa.
            normalizeText(filme['nomeptbr']).includes(termoPesquisa) // feat: Verifica se o nome em português normalizado do filme inclui o termo de pesquisa.
        ); // feat: Fecha o método 'filter'.
        exibirTimeline(filmesFiltrados); // feat: Chama a função 'exibirTimeline' com a lista de filmes filtrados.
    }

    // --- Lógica da Busca --- // style: Comentário explicando a seção de código da lógica de busca.
    const searchInput = document.getElementById('search-input'); // feat: Seleciona o elemento de input da busca pelo seu ID.
    const searchToggle = document.getElementById('search-toggle'); // feat: Seleciona o ícone de toggle da busca pelo seu ID.

    if (searchInput && searchToggle) { // feat: Verifica se ambos os elementos de busca foram encontrados no DOM.
        searchInput.addEventListener('keyup', function(event) { // feat: Adiciona um ouvinte de evento para a tecla pressionada no campo de busca.
            if (event.key === 'Enter') { // feat: Verifica se a tecla pressionada foi 'Enter'.
                iniciarPesquisa(); // feat: Chama a função 'iniciarPesquisa' se 'Enter' for pressionado.
            } // feat: Fecha o bloco da condição 'if'.
        }); // feat: Fecha o 'addEventListener'.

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
}); // feat: Fecha o ouvinte de evento 'DOMContentLoaded'.