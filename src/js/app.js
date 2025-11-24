// console.log("Pizza!");
import { getPizzas } from "./api/pizzas";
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

// const handleCreatePizza = (event) => {
//   event.preventDefoult()
//   const newPizza = {
//     name:EventTarget(pizzaName) ,
//     price: ,

//   }
// };

createForm.addEventListener("submit", handleCreatePizza);

loadPizzes();
