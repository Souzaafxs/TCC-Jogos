const gameSearch = document.getElementById("gameSearch");
const searchButton = document.getElementById("searchButton");

const gameCards = document.querySelectorAll(".game-card");

const noResults = document.getElementById("noResults");
const gamesCount = document.getElementById("gamesCount");


// FUNÇÃO PARA PESQUISAR JOGOS

function searchGames() {

    if (!gameSearch) {
        return;
    }

    const searchText = gameSearch.value.toLowerCase().trim();

    let visibleGames = 0;


    gameCards.forEach(function(card) {

        const gameName = card.dataset.game;

        if (gameName.includes(searchText)) {

            card.style.display = "block";

            visibleGames++;

        } else {

            card.style.display = "none";

        }

    });


    // ATUALIZAR QUANTIDADE DE JOGOS

    if (gamesCount) {
        gamesCount.textContent = visibleGames + " jogos";
    }


    // VERIFICAR SE EXISTEM RESULTADOS

    if (noResults && visibleGames === 0) {

        noResults.style.display = "block";

    } else if (noResults) {

        noResults.style.display = "none";

    }

}


// PESQUISA AO DIGITAR

if (gameSearch) {

    gameSearch.addEventListener("input", searchGames);

}


// PESQUISA AO CLICAR NO BOTÃO

if (searchButton) {

    searchButton.addEventListener("click", searchGames);

}