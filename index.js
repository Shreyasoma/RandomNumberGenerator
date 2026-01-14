let random = 0;
document.getElementById('myBtn').onclick = function () {
  random = Math.floor(Math.random() * 100) + 1;
  document.getElementById('generate').textContent = random;
};
