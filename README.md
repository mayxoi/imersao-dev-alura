# Imersão Dev com Google Gemini – Catálogo de Filmes da Marvel 🦸‍♂️

Lembrar a ordem dos filmes da Marvel nem sempre é fácil.  
Principalmente quando a gente quer maratonar “do começo” ou procurar aquele título específico.

Este projeto é um site onde você pode **pesquisar filmes da Marvel**, do início até os mais recentes, usando o **nome em português ou em inglês**, e visualizar a **linha do tempo de lançamentos**.

> 🔗 Repositório: https://github.com/mayxoi/imersao-dev-alura

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido durante a **Imersão Dev com Google Gemini** com foco em:

- Praticar **HTML, CSS, JavaScript e JSON**.
- Trabalhar com **listas de filmes estruturadas em JSON**.
- Aplicar **filtros e busca** usando JavaScript.
- Manipular o **DOM** para exibir os resultados na tela.
- Criar uma experiência simples e intuitiva para **devs iniciantes** entenderem a lógica por trás.

---

## ✨ Funcionalidades

- 🔎 **Busca por filmes da Marvel**  
  Pesquise usando o nome em **português ou inglês**.

- 📅 **Linha do tempo dos filmes**  
  Visualização dos filmes organizados de acordo com o **ano de lançamento**.

- 🧾 **Dados estruturados em JSON**  
  Todas as informações dos filmes (título, ano, etc.) estão organizadas em **JSON**, deixando o código mais limpo e fácil de manter.

- 🎬 **Lista de filmes com detalhes básicos**  
  Exibição de título e ano (e outros dados que você decidir mostrar).

- ⚡ **Interface simples e direta**  
  Focada em usabilidade e aprendizado, sem depender de frameworks.

---

## 📊 Estrutura dos dados em JSON

Os filmes são armazenados em um arquivo `data.json`, em uma estrutura semelhante a esta:

```json
[
  {
        "nome": "Iron Man",
        "nomeptbr": "Homem de Ferro",
        "ano": 2008,
        "link": "https://www.marvel.com/movies/iron-man",
        "imagem": "./assets/img/ironman.jpg",
        "descricao": "Tony Stark, um industrial bilionário e inventor genial, é sequestrado e forçado a construir uma arma devastadora. Em vez disso, usando sua inteligência e engenhosidade, Tony constrói uma armadura de alta tecnologia e escapa do cativeiro."
    },
    {
        "nome": "The Incredible Hulk",
        "nomeptbr": "O Incrível Hulk",
        "ano": 2008,
        "link": "https://www.marvel.com/movies/the-incredible-hulk",
        "imagem": "./assets/img/theincrediblehulk.jpg",
        "descricao": "O cientista Bruce Banner busca desesperadamente uma cura para a radiação gama que envenenou suas células e o transforma no Hulk. Vivendo nas sombras, ele precisa lutar contra o General Ross e sua máquina militar, que buscam explorá-lo."
    }
]
````

O JavaScript consome esses dados para montar a **lista de filmes** e a **linha do tempo**.

---

## 🧠 Para quem é este projeto?

* Devs iniciantes que querem ver **na prática** como:

  * trabalhar com **listas de dados em JSON**;
  * criar um **campo de busca** funcional;
  * usar **JavaScript** para filtrar e exibir informações;
  * montar uma **linha do tempo** baseada em ano de lançamento.

---

## 🛠 Tecnologias Utilizadas

* **HTML** – estrutura da página
* **CSS** – estilização e layout
* **JavaScript** – lógica da busca, filtros e manipulação do DOM
* **JSON** – estrutura de dados dos filmes

---

## 🚀 Como rodar o projeto

1. Clone o repositório:

   ```bash
   git clone https://github.com/mayxoi/imersao-dev-alura.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd imersao-dev-alura
   ```

3. Abra o arquivo `index.html` no navegador
   * Clique duas vezes no arquivo **ou**
   * Use a extensão *Live Server* (VS Code) para uma experiência melhor.

---

## 📂 Estrutura do Projeto

```text
.
├── assets/
│   ├── fonts/
│   ├── img/
│   ├── scripts/
│   │   ├── data.json
│   │   ├── script.js
│   │   └── timeline.js
│   └── styles/
│       ├── style.css
│       └── timeline.css
├── index.html
└── timeline.html
```
* `index.html` – página principal
* `timeline.html` – página da linha do tempo
* `assets/styles` – estilos da aplicação
* `assets/scripts` – lógica da aplicação e consumo do JSON
* `assets/scripts/data.json` – dados dos filmes da Marvel

---

## 📌 Status do Projeto
✅ **Pronto**, mas sempre aberto para melhorias e novas ideias.

---

## 🤝 Contribuições
Sugestões, melhorias e novas funcionalidades são bem-vindas!
Sinta-se à vontade para abrir uma **issue** ou enviar um **pull request**.
