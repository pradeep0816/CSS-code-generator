let border=document.getElementById("border")
let bordervalue=document.getElementById("border-value");

let bordertypes=document.getElementById("border-types")

let color=document.getElementById("color");
let colorvalue =document.getElementById("color-value");

let box =document.getElementById("box")

let code=document.getElementById("code")

colorvalue.innerHTML=color.value;

function borderjs(){

    let show = `${border.value}px ${bordertypes.value} ${color.value}`;
    box.style.border=show;

    code.innerHTML=`border  : ${border.value}px ${bordertypes.value} ${color.value}`

    bordervalue.innerHTML=`${border.value}px`;
    colorvalue.innerHTML=color.value;
}

let all = [border,bordertypes ,color];
for(let i=0; i<all.length; i++){
    all[i].addEventListener("input", borderjs)
}