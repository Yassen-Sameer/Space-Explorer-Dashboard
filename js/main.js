"use strict";

import "./Launches.js";
import "./palntes.js";
import "./constants.js";
import "./homePage.js";



const sidebar = document.getElementById("sidebar");
const sidebarToggleBtn = document.getElementById("sidebar-toggle");

if (sidebarToggleBtn && sidebar) {
  sidebarToggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-mobile");
    sidebar.classList.toggle("-translate-x-0");
    sidebar.classList.add("z-50");
  });

  document.addEventListener("click", (e) => {
    const isClickInsideSidebar = sidebar.contains(e.target);
    const isClickOnToggleBtn = sidebarToggleBtn.contains(e.target);

    if (
      window.innerWidth < 1024 && 
      !isClickInsideSidebar &&
      !isClickOnToggleBtn &&
      !sidebar.classList.contains("sidebar-mobile")
    ) {
      sidebar.classList.add("sidebar-mobile");
    }
  });
}


const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");

const activeClasses = ["bg-blue-500/10", "text-blue-400"];
const inactiveClasses = ["text-slate-300", "hover:bg-slate-800"];

function setActiveLink(clickedLink) {
  navLinks.forEach((link) => {
    link.classList.remove(...activeClasses);
    link.classList.add(...inactiveClasses);
  });

  clickedLink.classList.remove(...inactiveClasses);
  clickedLink.classList.add(...activeClasses);
}

function showSection(sectionId) {
  sections.forEach((section) => {
    if (section.dataset.section === sectionId) {
      section.classList.remove("hidden");
    } else {
      section.classList.add("hidden");
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetSection = link.dataset.section;

    showSection(targetSection);

    setActiveLink(link);

    if (window.innerWidth < 1024 && sidebar) {
      sidebar.classList.add("sidebar-mobile");
    }
  });
});