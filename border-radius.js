let allcorner=document.getElementById("all");
let allcornervalue = document.getElementById("all-value")

let topleft=document.getElementById("top-left");
let topleftvalue=document.getElementById("top-left-value");

let topright=document.getElementById("top-right");
let toprightvalue=document.getElementById("top-right-value");

let bottomleft=document.getElementById("bottom-left");
let bottomleftvalue=document.getElementById("bottom-left-value");

let bottomright=document.getElementById("bottom-right");
let bottomrightvalue=document.getElementById("bottom-right-value");

let box=document.getElementById("box");

let code=document.getElementById("code");

function border_radius(){
    topleftvalue.innerHTML=`${topleft.value}px`;
    toprightvalue.innerHTML=`${topright.value}px`;
    bottomleftvalue.innerHTML=`${bottomleft.value}px`;
    bottomrightvalue.innerHTML=`${bottomright.value}px`;

    code.innerHTML=`border-radius  : ${topleft.value}px ${topright.value}px ${bottomright.value}px ${bottomleft.value}px`

    box.style.borderRadius=`${topleft.value}px ${topright.value}px ${bottomright.value}px ${bottomleft.value}px`
}
function forallcorner(){
    allcornervalue.innerHTML=`${allcorner.value}px`;
    code.innerHTML=`border-radius  : ${allcorner.value}px`;
    box.style.borderRadius=`${allcorner.value}px`
}
allcorner.addEventListener("input", forallcorner)


let all = [topleft, topright, bottomleft, bottomright];

for(let i=0; i<all.length; i++){
    all[i].addEventListener("input", border_radius);
}
