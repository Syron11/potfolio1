// --------------------
// Cursor-follow glow
// --------------------
const cursor = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", (e) => {
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});

// --------------------
// Typing effect
// --------------------
const name = "Baktybay";
const roles = ["Frontend Developer", "UI Enthusiast", "Problem Solver"];
const typingEl = document.getElementById("typing");

// Печатаем имя сразу
typingEl.textContent = name + " — ";
let i = 0;
let j = 0;

function typeRoles() {
  if (i < roles.length) {
    if (j < roles[i].length) {
      typingEl.textContent = name + " — " + roles[i].substring(0, j + 1);
      j++;
      setTimeout(typeRoles, 120);
    } else {
      setTimeout(() => {
        let k = roles[i].length;
        function deleteRole() {
          if (k > 0) {
            typingEl.textContent = name + " — " + roles[i].substring(0, k - 1);
            k--;
            setTimeout(deleteRole, 50);
          } else {
            i = (i + 1) % roles.length;
            j = 0;
            typeRoles();
          }
        }
        deleteRole();
      }, 1000);
    }
  }
}
typeRoles();

// --------------------
// Parallax hero photo
// --------------------
const heroPhoto = document.querySelector(".hero-photo img");
window.addEventListener("scroll", () => {
  const offset = window.scrollY;
  heroPhoto.style.transform = `translateY(${offset * 0.05}px)`;
});

// --------------------
// IntersectionObserver для всех анимаций
// --------------------
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // для обычных элементов с .hidden
      if (entry.target.classList.contains("hidden")) {
        entry.target.classList.add("show");
      }

      // для skills
      if (entry.target.id === "skills") {
        entry.target.querySelectorAll(".skill-fill").forEach((fill) => {
          fill.style.setProperty("--skill-width", fill.dataset.width);
          fill.classList.add("animate");
        });
      }
    }
  });
});

// скрытые элементы
document.querySelectorAll(".hidden").forEach((el) => observer.observe(el));
// секция skills
observer.observe(document.getElementById("skills"));
