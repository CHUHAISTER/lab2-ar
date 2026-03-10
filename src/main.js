window.loadTask = function (taskName) {
  console.log("Перехід на " + taskName);
  window.location.href = `./${taskName}.html`;
};