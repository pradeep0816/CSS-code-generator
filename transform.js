let rotate = document.getElementById("rotate");
let rotatevalue=document.getElementById("rotate-value");

let scale=document.getElementById("scale");
let scalevalue=document.getElementById("scale-value");

let skew=document.getElementById("skew");
let skewvalue=document.getElementById("skew-value");

let translatex=document.getElementById("translate-x");
let translatexvalue=document.getElementById("translate-x-value");

let translatey=document.getElementById("translate-y");
let translateyvalue=document.getElementById("translate-y-value")

let box=document.getElementById("box");

let code = document.getElementById("code")

let o_rotate=rotate.value;
let o_scale=scale.value;
let o_skew=skew.value;
let o_translatex=translatex.value;
let o_translatey=translatey.value;

function transform(){
    rotatevalue.innerHTML=`${rotate.value}deg`;
    scalevalue.innerHTML=scale.value;
    skewvalue.innerHTML=`${skew.value}deg`;
    translatexvalue.innerHTML=`${translatex.value}px`;
    translateyvalue.innerHTML=`${translatey.value}px`;

    
    let show=`translate(${translatex.value}px, ${translatey.value}px) scale(${scale.value}) rotate(${rotate.value}deg) skew(${skew.value}deg)`

    box.style.transform=show;

    code.innerHTML=`transform :  ${show}`
}

let all =[rotate, scale, skew, translatex, translatey];

for(let i=0; i<all.length; i++){
    all[i].addEventListener("input", transform);
}