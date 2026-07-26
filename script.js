const toggleBtn = document.getElementById('toggleBtn');
const userCard = document.getElementById('userCard');

toggleBtn.addEventListener('click', function() {
  userCard.classList.toggle('dark-mode');
});
