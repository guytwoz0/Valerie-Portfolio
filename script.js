
/* =====================================
   CHRISTIAN M. ANDRADE PORTFOLIO
   JAVASCRIPT
===================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

  navMenu.classList.toggle("active");

  menuToggle.textContent =
    navMenu.classList.contains("active") ? "✕" : "☰";

});


/* CLOSE MENU AFTER CLICKING A LINK */

document.querySelectorAll("#navMenu a").forEach(function(link) {

  link.addEventListener("click", function() {

    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";

  });

});


/* AUTOMATIC CURRENT YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =====================================
   SKILLS SECTION

   HOW TO ADD MORE SKILLS:

   Copy one object below.
   Change the title and skills.
===================================== */

const skills = [

  {
    title: "01 — Technical Skills",

    items: [
      "Basic knowledge of Mechatronics",
      "Technical drawing and interpretation"
    ]

  },

  {
    title: "02 — Creative Skills",

    items: [
      "Drawing and sketching",
      "Creating visual presentations"
    ]

  }

];


/* DISPLAY SKILLS */

const skillsContainer =
  document.getElementById("skillsContainer");

skills.forEach(function(skill) {

  const card = document.createElement("div");

  card.classList.add("skill-card");

  const heading = document.createElement("h3");
  heading.textContent = skill.title;

  const list = document.createElement("ul");

  skill.items.forEach(function(item) {

    const listItem = document.createElement("li");

    listItem.textContent = item;

    list.appendChild(listItem);

  });

  card.appendChild(heading);
  card.appendChild(list);

  skillsContainer.appendChild(card);

});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(
  ".section-heading, .about-grid, .goal-item, " +
  ".interest-card, .skill-card, .timeline-item, " +
  ".contact-inner, .intro-strip"
);

revealElements.forEach(function(element) {

  element.classList.add("reveal");

});


/* CHECK IF BROWSER SUPPORTS INTERSECTION OBSERVER */

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add("active");

        observer.unobserve(entry.target);

      }

    });

  }, {

    threshold: 0.12

  });


  revealElements.forEach(function(element) {

    observer.observe(element);

  });

} else {

  /* SHOW CONTENT IF OBSERVER IS NOT SUPPORTED */

  revealElements.forEach(function(element) {

    element.classList.add("active");

  });

}


/* =====================================
   PROFILE IMAGE CHECK

   Check if christian.jpg exists.
===================================== */

document.querySelectorAll(
  ".profile-image, .about-photo img"
).forEach(function(image) {

  image.addEventListener("error", function() {

    console.error(
      "Profile picture not found! " +
      "Make sure christian.jpg is beside index.html."
    );

  });

});
