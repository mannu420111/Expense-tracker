let textbox = document.getElementById("textbox");

function getOrder(callback){
    textbox.innerText="Ordering Coffee\n";

    setTimeout(callback, 2000);

}

function selectCoffee(){
textbox.innerText+="Coffee Ready \n";
}

getOrder(selectCoffee);