
const x = document.body;
const y = document.getElementById("dark");

x.className = localStorage.theme || "light";

y.onclick = () => {
  x.classList.toggle("dark");
  x.classList.toggle("light");
  localStorage.theme = x.className;
  
};
/*==================-*/

  const scrollBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollBtn.style.display = "flex";
    } else {
      scrollBtn.style.display = "none";
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });



