let gray = document.getElementById("gray");
let gray_value = document.getElementById("gray-value");

let sepia = document.getElementById("sepia");
let sepia_value = document.getElementById("sepia-value");

let blur = document.getElementById("blur")
let blur_value = document.getElementById("blur-value")

let bright = document.getElementById("bright")
let bright_value = document.getElementById("bright-value")

let hue = document.getElementById("hue")
let hue_value = document.getElementById("hue-value")

let saturate = document.getElementById("saturate")
let saturate_value = document.getElementById("saturate-value")

let opacity = document.getElementById("opacity")
let opacity_value = document.getElementById("opacity-value")

let contrast = document.getElementById("contrast")
let contrast_value = document.getElementById("contrast-value")

let invert = document.getElementById("invert")
let invert_value = document.getElementById("invert-value")

let img = document.getElementById("img");

let code = document.getElementById("code");

let ori_gray = gray.value;
let ori_sepia = sepia.value;
let ori_blur = blur.value;
let ori_bright = bright.value;
let ori_hue = hue.value;
let ori_saturate = saturate.value;
let ori_opacity = opacity.value;
let ori_contrast = contrast.value;
let ori_invert = invert.value;

function filter() {
    gray_value.innerHTML = `${gray.value}%`;
    sepia_value.innerHTML = `${sepia.value}%`;
    blur_value.innerHTML = `${blur.value}px`;
    bright_value.innerHTML = `${bright.value}%`;
    hue_value.innerHTML = `${hue.value}deg`;
    saturate_value.innerHTML = `${saturate.value}%`;
    opacity_value.innerHTML = `${opacity.value}%`;
    contrast_value.innerHTML = `${contrast.value}%`;
    invert_value.innerHTML = `${invert.value}%`;

    img.style.filter = `grayscale(${gray.value}%) sepia(${sepia.value}%) blur(${blur.value}px) brightness(${bright.value}%) hue-rotate(${hue.value}deg) saturate(${saturate.value}%) opacity(${opacity.value}%) contrast(${contrast.value}%) invert(${invert.value}%)`;

    let all_code = `${gray.value === ori_gray ? " " : `grayscale(${gray.value}%)`} 
                                ${sepia.value === ori_sepia ? " " : `sepia(${sepia.value}%)`}
                                ${blur.value === ori_blur ? " " : `blur(${blur.value}px)`}
                                ${bright.value === ori_bright ? " " : `brightness(${bright.value}%)`}
                                ${hue.value === ori_hue ? " " : `hue(${hue.value}deg)`}
                                ${saturate.value === ori_saturate ? " " : `saturate(${saturate.value}%)`}
                                ${opacity.value === ori_opacity ? " " : `opacity(${opacity.value}%)`}
                                ${contrast.value === ori_contrast ? " " : `contrast(${contrast.value}%)`}
                                ${invert.value === ori_invert ? " " : `invert(${invert.value}%)`}`;

    code.innerHTML = `filter  : ${all_code}`
}

let all = [gray, sepia, blur, bright, hue, saturate, opacity, contrast, invert];

for (let i = 0; i < all.length; i++) {
    all[i].addEventListener("input", filter)
}