'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });

// -----------------------------------------------------------------------------
// TESTIMONIALS & MODAL (Recommandations)
// -----------------------------------------------------------------------------

// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variables (contenu)
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// NOUVEAU : Variables pour l'image de recommandation
const modalRecImgBox = document.querySelector('.modal-recommandation-box'); 
const modalRecImg = document.querySelector('.modal-recommandation-img');

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    // 1. Remplir les infos de base (Avatar, Nom, Texte)
    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    // 2. LOGIQUE POUR L'IMAGE DE RECOMMANDATION (LETTRE)
    const recImgSrc = this.getAttribute('data-recommandation-img');

    // Vérifie si modalRecImgBox existe (pour éviter une erreur si le HTML n'est pas encore mis à jour)
    if (modalRecImgBox && modalRecImg) {
        if (recImgSrc) {
            modalRecImg.src = recImgSrc;
            modalRecImgBox.style.display = "block"; // Affiche l'image
        } else {
            modalRecImgBox.style.display = "none"; // Cache si pas d'image
            modalRecImg.src = ""; // Vide la source pour éviter d'afficher l'ancienne image
        }
    }

    // 3. Ouvrir la modale
    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);

// -----------------------------------------------------------------------------
// CUSTOM SELECT & FILTER
// -----------------------------------------------------------------------------

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}

// -----------------------------------------------------------------------------
// CONTACT FORM
// -----------------------------------------------------------------------------

const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

// -----------------------------------------------------------------------------
// PAGE NAVIGATION
// -----------------------------------------------------------------------------
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(link => {
  link.addEventListener("click", function () {

    const targetPage = this.innerText.trim().toLowerCase();

    // 1. Reset pages
    pages.forEach(page => {
      page.classList.remove("active");
    });

    // 2. Reset navbar links
    navigationLinks.forEach(btn => {
      btn.classList.remove("active");
    });

    // 3. Activer la bonne page
    pages.forEach(page => {
      if (page.dataset.page === targetPage) {
        page.classList.add("active");
      }
    });

    // 4. Activer le bouton cliqué
    this.classList.add("active");

    window.scrollTo(0, 0);
  });
});
