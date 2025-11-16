// Menu toggle
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');

menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('open');
  menuIcon.classList.toggle('bx-x');
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      // close mobile nav if open
      if(navbar.classList.contains('open')){
        navbar.classList.remove('open');
        menuIcon.classList.remove('bx-x');
      }
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Update year in footer (optional element check)
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.innerText = new Date().getFullYear();
}

// 🔹 Show Admin + Logout if user is logged in
document.addEventListener("DOMContentLoaded", function() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const topBtn = document.querySelector(".top-btn");

  if (isLoggedIn === "true") {
    topBtn.innerHTML = `
      <a href="admin.html" target="_blank" class="nav-btn btn-dark">Admin Panel</a>
      <a href="#" id="logoutBtn" class="nav-btn outline">Logout</a>
    `;
  }

  // 🔹 Logout functionality
  document.addEventListener("click", function(e) {
    if (e.target && e.target.id === "logoutBtn") {
      e.preventDefault();
      localStorage.removeItem("isLoggedIn");
      alert("You have been logged out!");
      window.location.href = "login.html";
    }
  });
});
