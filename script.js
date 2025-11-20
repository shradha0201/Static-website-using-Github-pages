document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('greetBtn');
  const msg = document.getElementById('greetMsg');
  btn.addEventListener('click', () => {
    msg.textContent = 'Hello! Thanks for visiting — good luck with your submission.';
    msg.classList.remove('hidden');
  });
});
