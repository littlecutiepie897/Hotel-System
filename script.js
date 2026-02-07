let items = ["pizza", "biryani"]
function hotel() {
   let menu = "";
  for (let i = 0; i < items.length; i++) {
    menu += items[i];

    if (i < items.length - 1) {
      menu += " / ";
    }
  }
   let order = prompt("Enter what do you want to eat:" + " " + menu)
     let found = false;
  for (let i = 0; i < items.length; i++) {
    if (order === items[i]) {
      found = true;
      break;
    }
  }
  if (found === false) {
    alert("Sorry! This item is not available.");
    return;
  }
   let type = ""
   let size = ""
   let flavor = ""
   let exToppings = ""
   let pizzaSize = ""
   let price = 0
   switch (order) {
      case "biryani":
         type = prompt("chicken or beef?")
         size = prompt("small, medium or large?")
         drink = prompt("Do you want drink with it? available: 7up, pepsi, dew")
         if (size === "small") {
            price = 200
         }
         else if (size === "medium") {
            price = 300
         }
         else if (size === "large") {
            price = 450
         } else {
            alert("Size not available")
            return;
         }
         if (type === "beef") {
            price += 100
         }
         else if (type === "chicken") {
            price += 0
         }
         else {
            alert("Invalid type")
            return;
         }
         if (drink === "7up" && drink === "pepsi" && drink === "dew"){
            price += 100
         }
             else if (drink === "no drink"){
            price += 0
         }
        else {
         alert("Sorry we dnt have this item avaiable right now.")
        }
         alert(size + " " + type + " " + order + " " + "with " + drink + " " + "=" + price)
      case "pizza":
         flavor = prompt("Which flavor would you like? opt:Malai Boti, Fajita, Tikka, American")
         if (flavor === "malai boti") {
            price += 200
         }
         else if (flavor === "fajita") {
            price += 150
         }
         else if (flavor === "tikka") {
            price += 100
         }
         else if (flavor === "american") {
            price += 500
         }
         else if (flavor === "no") {
            price += 0
         }
         else {
            alert("Sorry we dont have that flavor available.")
            return;
         }
         drink = prompt("Do you want drink with it? available: 7up, pepsi, dew")
            if (drink === "7up" || drink === "pepsi" || drink === "dew"){
            price += 100
         }
         else if (drink === "no drink"){
            price += 0
         }
        else {
         alert("Sorry we dont have this item avaiable right now.")
        }
         pizzaSize = prompt("Small, Large or Medium?")
         if (pizzaSize === "small") {
            price = 300
         }
         else if (pizzaSize === "medium") {
            price = 500
         }
         else if (pizzaSize === "large") {
            price = 800
         }
         else {
            alert("Invalid size!")
            return;
         }
         exToppings = prompt("Would you like any toppings in it? opt: Extra Cheese, Extra Chicken")


         if (exToppings === "extra cheese") {
            price += 100
         }
         else if (exToppings === "extra chicken") {
            price += 200
         }
         else if (exToppings === "no toppings") {
            price += 0
         }
         else {
            alert("Sorry we dont have this topping available.")
         }
         alert(pizzaSize + " " + flavor + " " + "pizza with" + " " + exToppings + " with " + drink +" = " + price)
   }
}
hotel()