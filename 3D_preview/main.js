import "./style.css";
import Experience from "./Experience/Experience.js";

const experience = new Experience(document.querySelector(".experience-canvas"));

// See More button functionality
document.addEventListener("DOMContentLoaded", () => {
  const seeMoreBtn = document.getElementById("see-more-btn");

  if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", () => {
      console.log("Opening gallery page");
      window.open("http://localhost:8084/gallery", "_blank");
    });
  }
});
