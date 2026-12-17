// MENU PARA CELULARES

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function() {

        navigation.classList.toggle("show");

    });

}


// FECHAR MENU APÓS CLICAR EM UM LINK

if (navigation) {

    const menuLinks = navigation.querySelectorAll("a");

    menuLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navigation.classList.remove("show");

        });

    });

}