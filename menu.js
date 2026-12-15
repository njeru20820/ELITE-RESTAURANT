
const meals = document.querySelectorAll("main figure");
meals.forEach(function (meal) {
  meal.addEventListener("click", function () {
    const dishName = meal.querySelector("strong").textContent;

    alert("You selected: " + dishName);
  });
});