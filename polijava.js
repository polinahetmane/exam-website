document.addEventListener("DOMContentLoaded", function() {
  var chooseday = document.getElementById("chooseday");
  var dayMenu = document.getElementById("days");
  var day1Link = document.getElementById("day1Link");
  var day2Link = document.getElementById("day2Link");
  var day3Link = document.getElementById("day3Link");
  var backToTopButton = document.getElementById("backtotop");

// 1. Apri/chiudi il menu "Choose the day"
if (chooseday && dayMenu) {
  chooseday.addEventListener("click", function() {
    dayMenu.classList.toggle("day-menu-open");
  });

// 2. Chiusura automatica del menu se clicchi fuori dal bottone e dal menu
document.addEventListener("click", function(event) {
  if (!chooseday.contains(event.target) && !dayMenu.contains(event.target)) {
    dayMenu.classList.remove("day-menu-open");
  }
});
}

// 3. Scorrimento dolce verso il giorno scelto + chiusura del menu
function goToDay(linkElement, sectionid) {
  if (!linkElement) {
    return;
  }
  linkElement.addEventListener("click", function(event) { 
    event.preventDefault();
    var targetSection = document.getElementById(sectionid);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
    if (dayMenu) {
      dayMenu.classList.remove("day-menu-open");
    }
  });
}  
 
  goToDay(day1Link, "day1");
  goToDay(day2Link, "day2");
  goToDay(day3Link, "day3");

// 4. Tasto "Torna su"
if (backToTopButton) {
  backToTopButton.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
});
