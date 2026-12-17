
// ELEMENTOS DA PÁGINA

const gameSearch = document.getElementById("gameSearch");
const searchButton = document.getElementById("searchButton");

const gameCards = document.querySelectorAll(".game-card");

const gamesCount = document.getElementById("gamesCount");
const noResults = document.getElementById("noResults");

const showMoreButton = document.getElementById("showMoreButton");


// CONFIGURAÇÃO INICIAL

const initialGames = 6;

let gamesExpanded = false;


// FUNÇÃO PARA NORMALIZAR A PESQUISA

function normalizeText(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


// FUNÇÃO PARA ATUALIZAR OS JOGOS

function updateGames() {

    const searchText = normalizeText(gameSearch.value);

    let visibleGames = 0;


    // VERIFICAR CADA CARD

    gameCards.forEach(function(card, index) {

        const gameName = normalizeText(
            card.dataset.game + " " +
            card.querySelector("h3").textContent
        );

        const matchesSearch = gameName.includes(searchText);


        // QUANDO EXISTIR UMA PESQUISA

        if (searchText !== "") {

            if (matchesSearch) {

                card.style.display = "block";
                visibleGames++;

            } else {

                card.style.display = "none";

            }

        }

        // QUANDO A PESQUISA ESTIVER VAZIA

        else {

            card.style.display = "";

            if (index >= initialGames) {

                if (gamesExpanded) {

                    card.classList.add("show-game");

                } else {

                    card.classList.remove("show-game");

                }

            }

            visibleGames++;

        }

    });


    // ATUALIZAR CONTADOR

    if (searchText !== "") {

        gamesCount.textContent = visibleGames + " jogos encontrados";

    } else {

        gamesCount.textContent = gameCards.length + " jogos";

    }


    // VERIFICAR RESULTADOS

    if (visibleGames === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }


    // ESCONDER O BOTÃO DURANTE A PESQUISA

    if (searchText !== "") {

        showMoreButton.style.display = "none";

    } else {

        showMoreButton.style.display = "inline-flex";

    }

}


// BOTÃO VER MAIS / VER MENOS

showMoreButton.addEventListener("click", function() {

    gamesExpanded = !gamesExpanded;

    if (gamesExpanded) {

        showMoreButton.textContent = "Ver menos ↑";

        showMoreButton.setAttribute("aria-expanded", "true");

    } else {

        showMoreButton.textContent = "Ver mais jogos ↓";

        showMoreButton.setAttribute("aria-expanded", "false");

    }

    updateGames();

});


// PESQUISA AO DIGITAR

gameSearch.addEventListener("input", updateGames);


// PESQUISA AO CLICAR NO BOTÃO

searchButton.addEventListener("click", updateGames);


// INICIAR A PÁGINA

updateGames();
