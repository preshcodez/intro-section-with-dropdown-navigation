let featureBtn = document.querySelector("#featureBtn");
let featureIcon = document.querySelector("#featureIcon");
let featureMenu = document.querySelector("#featureMenu");
let companyBtn = document.querySelector("#companyBtn");
let companyMenu = document.querySelector("#companyMenu");
let companyIcon = document.querySelector("#companyIcon");
let sidebarFeatureBtn = document.querySelector("#sidebarFeatureBtn");
let sidebarFeatureIcon = document.querySelector("#sidebarFeatureIcon");
let sidebarFeatureMenu = document.querySelector("#sidebarFeatureMenu");
let sidebarCompanyBtn = document.querySelector("#sidebarCompanyBtn");
let sidebarCompanyMenu = document.querySelector("#sidebarCompanyMenu");
let sidebarCompanyIcon = document.querySelector("#sidebarCompanyIcon");

let menuBtn = document.querySelector("#menuBtn");
let closeSidebarBtn = document.querySelector("#closeSidebarBtn");
let sidebar = document.querySelector("#sidebar");
let overlay = document.querySelector("#overlay");

menuBtn.addEventListener("click", () => {
  sidebar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
});

closeSidebarBtn.addEventListener("click", () => {
  sidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});

overlay.addEventListener("click", () => {
  sidebar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});

featureBtn.addEventListener("click", () => {
  console.log("clicked");
  featureMenu.classList.toggle("hidden");
  if (featureMenu.classList.contains("hidden")) {
    featureIcon.src = "images/icon-arrow-down.svg";
  } else {
    featureIcon.src = "images/icon-arrow-up.svg";
  }
});
// featureBtn.addEventListener("", () => {});

companyBtn.addEventListener("click", () => {
  console.log("clicked");
  companyMenu.classList.toggle("hidden");
  if (companyMenu.classList.contains("hidden")) {
    companyIcon.src = "images/icon-arrow-down.svg";
  } else {
    companyIcon.src = "images/icon-arrow-up.svg";
  }
});

sidebarFeatureBtn.addEventListener("click", () => {
  console.log("clicked");
  sidebarFeatureMenu.classList.toggle("hidden");
  if (sidebarFeatureMenu.classList.contains("hidden")) {
    sidebarFeatureIcon.src = "images/icon-arrow-down.svg";
  } else {
    sidebarFeatureIcon.src = "images/icon-arrow-up.svg";
  }
});

sidebarCompanyBtn.addEventListener("click", () => {
  console.log("clicked");
  sidebarCompanyMenu.classList.toggle("hidden");
  if (sidebarCompanyMenu.classList.contains("hidden")) {
    sidebarCompanyIcon.src = "images/icon-arrow-down.svg";
  } else {
    sidebarCompanyIcon.src = "images/icon-arrow-up.svg";
  }
});
