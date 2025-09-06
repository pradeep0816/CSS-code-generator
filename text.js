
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