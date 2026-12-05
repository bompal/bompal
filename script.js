document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById('toggelsibar');
  const sidebar = document.getElementById('sidbar');

  toggleBtn.addEventListener('click', function () {
    sidebar.classList.toggle('active');
  });
});