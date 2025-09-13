Document;addEventListener("DOMContentLoaded"),function(){
const typeselect = document.getElementById("type");
const toppingCheckboxes = document .querySelectorAll(".extra");


typeselect.addEventListener("change",updateprice);
console.log("type of order changed");
toppingCheckboxes.forEach(topping) => {
topping.addEventListener("change", updateprice);
}
};
extracheckboxes.forEach{(extra)} => 
    extra.addEventListener("change", updateprice)};

updateprice();

