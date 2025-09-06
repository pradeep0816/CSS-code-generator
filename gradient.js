let list = document.getElementById("list");

let degree = document.getElementById("degree");
let degreevalue = document.getElementById("degree-value")

let stcolor = document.getElementById("st-color");
let stcolorvalue = document.getElementById("st-color-value")

let endcolor = document.getElementById("end-color");
let endcolorvalue = document.getElementById("end-color-value");

let extracolor=document.getElementById("extra-color")
let extracolorvalue=document.getElementById("extra-color-value")

let box = document.getElementById("box")

let code = document.getElementById("code")

let addbtn=document.getElementById("add")

let extra=document.getElementById("extra");

stcolorvalue.innerHTML = stcolor.value;
endcolorvalue.innerHTML = endcolor.value;
extracolorvalue.innerHTML=extracolor.value;

function gradient() {

    let colors =`${stcolor.value}, ${endcolor.value}`;

    if(extra.style.display==="block"){
        colors +=`,${extracolor.value}`
    }

    let angle = list.value.includes("linear")?`${degree.value}deg,` : " ";

    let show = `${list.value}-gradient(${angle} ${colors})`
    box.style.background=show;

    code.innerHTML=`background : ${show}`


    degreevalue.innerHTML=`${degree.value} deg`;
    endcolorvalue.innerHTML = endcolor.value;
    stcolorvalue.innerHTML = stcolor.value;
    extracolorvalue.innerHTML=extracolor.value;
}

let all =[list, degree, stcolor, endcolor,extracolor];
for(let i=0; i<all.length; i++){
    all[i].addEventListener("input", gradient);
}

extra.style.display="none"

function addcolor(){
extra.style.display="block"
} 