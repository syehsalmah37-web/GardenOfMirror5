// Smooth scroll reveal animation
const scrollElements = document.querySelectorAll(".fade-scroll");

const scrollAnim = () => {
  scrollElements.forEach((el) => {
    const rect = el.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", scrollAnim);
scrollAnim(); // untuk load awal ketika berada di atas
