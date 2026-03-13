let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function() {
   let item = document.createElement("li");
   item.innerText = inp.value;



   let delbtn = document.createElement("button");
   delbtn.innerHTML = "delete";
   delbtn.classList.add("delete");
   item.appendChild(delbtn);

   let dbtn = document.querySelector
   ul.appendChild(item);
   inp.value = "";
});


// let delbtns = document.querySelectorAll(".delete");

// for(delbtn of delbtns){
//     delbtn.addEventListener("click", function() {
//         let par = this.parentElement;
//         par.remove();
//     });
// }

ul.addEventListener("click", function (event) {
    if(event.target.nodeName == "BUTTON"){
        let itemlist = event.target.parentElement;
        itemlist.remove();
    }
});