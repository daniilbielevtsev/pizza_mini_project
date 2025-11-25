// console.log("Pizza!");
import { createPizza, getPizzas } from "./api/pizzas";
import Handelbars from "handlebars";
import pizzaListTemplate from "bundle-text:./templates/pizza__list.hbs";
const pizzaList = document.querySelector("[data-pizza]");
const refreshPizzaLIstButton = document.querySelector("[data-Refresh]");
const pizzaListCompail = Handelbars.compile(pizzaListTemplate);
const createForm = document.querySelector("[data-createPizzaForm]");

const loadPizzes = async () => {
  const pizza = await getPizzas();
  pizzaList.innerHTML = pizzaListCompail(pizza);
};

const handelRefreshPizzaList = () => {
  loadPizzes();
};

refreshPizzaLIstButton.addEventListener("click", handelRefreshPizzaList);

const handleCreatePizza = async (event) => {
  event.preventDefault();
  const ingredients = event.target.pizzaIngredients.value
    .split(",")
    .map((str) => str.trim());
  const newPizza = {
    name: event.target.pizzaName.value,
    price: event.target.pizzaPrice.value,
    ingredients: ingredients,
    image: event.target.pizzaImg.value,
  };
  const result = await createPizza(newPizza);
  console.log(result);
  loadPizzes();
  event.target.reset();
};

createForm.addEventListener("submit", handleCreatePizza);

loadPizzes();
