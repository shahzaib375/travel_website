const header = document.getElementById("header")
window.addEventListener("scroll",()=>{
    header.classList.toggle("sticky",window.scrollY>0); 

})
const menutoggle = document.getElementById('toggle')
menutoggle.addEventListener("click",()=>{
  const headernav= document.querySelector(".header-nav")
  headernav.classList.toggle('active');
})