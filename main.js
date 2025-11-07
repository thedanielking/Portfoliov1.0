// theme
const dark = document.getElementById("dark");
const light = document.getElementById("light");

dark.addEventListener("click", ()=>{
    document.documentElement.classList.add("dark-mode");
    dark.classList.add("active");
    light.classList.remove("active");
})
light.addEventListener("click", ()=>{
    document.documentElement.classList.remove("dark-mode");
    dark.classList.remove("active");
    light.classList.add("active");
})

// 









// byre - live preview: https://byre-com.vercel.app/
// code repository: https://github.com/thedanielking/Byre.com

//spacetourism - live preview: https://space-tourism-website-ruddy-tau.vercel.app/
//code repository: https://github.com/thedanielking/Space_Tourism-website

//ecommerce - live preview: https://e-commerce-product-page-six-eta.vercel.app/
//code repository: https://github.com/thedanielking/e-commerce-Product-Page

//hospital - live preview: https://hospital-khaki-beta.vercel.app/
//code repository: https://github.com/thedanielking/Hospital
















