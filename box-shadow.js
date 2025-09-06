//  Box-Shadow

let opacity = document.getElementById("opacity");
let opacityvalue = document.getElementById("opacity-value");

let spread = document.getElementById("spread");
let spreadvalue = document.getElementById("spread-value");

let blur = document.getElementById("blur");
let blurvalue = document.getElementById("blur-value");

let vertical = document.getElementById("vertical");
let verticalvalue = document.getElementById("vertical-value");

let hori = document.getElementById("hori");
let horivalue = document.getElementById("hori-value");

let color = document.getElementById("color");
let colorvalue =document.getElementById("color-value")

let box =document.getElementById("box");

let code=document.getElementById("code")

let inset =document.getElementById("inset");

colorvalue.innerHTML=color.value;
function boxShadow(){
    let show=`${hori.value}px ${vertical.value}px ${blur.value}px ${spread.value}px ${color.value} ${inset.checked ? "inset" : " "}`

    code.innerHTML=`box-shadow : ${hori.value}px ${vertical.value}px ${blur.value}px ${spread.value}px ${color.value} ${inset.checked ? "inset" : " "} ` 

    box.style.boxShadow=show;

    horivalue.innerHTML=`${hori.value}px`;
    verticalvalue.innerHTML=`${vertical.value}px`
    blurvalue.innerHTML=`${blur.value}px`;
    spreadvalue.innerHTML=`${spread.value}px`;
    colorvalue.innerHTML=color.value;
    
}

let all=[hori, vertical, blur, spread, color, inset];
 for(let i=0; i<all.length; i++){
    all[i].addEventListener("input", boxShadow)
 }


// Text - shadow


let thori = document.getElementById("t-hori");
let thorivalue = document.getElementById("t-hori-value");

let tvertical = document.getElementById("t-vertical");
let tverticalvalue = document.getElementById("t-vertical-value");

let tblur = document.getElementById("t-blur");
let tblurvalue = document.getElementById("t-blur-value");

let topacity = document.getElementById("t-opacity");
let topacityvalue = document.getElementById("t-opacity-value");

let tcolor = document.getElementById("t-color");
let tcolorvalue = document.getElementById("t-color-value");

let tinset = document.getElementById("t-inset");
let tinsetvalue = document.getElementById("t-inset-value");

let tcode = document.getElementById("t-code")

let text = document.getElementById("text")

tcolorvalue.innerHTML = tcolor.value;

function textshadow() {
    let show = `${thori.value}px ${tvertical.value}px ${tblur.value}px ${tcolor.value}`

    text.style.textShadow=show;

    tcode.innerHTML=`Text-shadow :  ${show}`;

    thorivalue.innerHTML = `${thori.value}px`;
    tverticalvalue.innerHTML = `${tvertical.value}px`
    tblurvalue.innerHTML = `${tblur.value}px`;
    topacityvalue.innerHTML =`${topacity.value}px`;
    tcolorvalue.innerHTML = tcolor.value;
}
let alll = [thori, tvertical, tblur, tcolor,topacity ];


for (let i = 0; i < alll.length; i++) {
    alll[i].addEventListener("input", textshadow)
}