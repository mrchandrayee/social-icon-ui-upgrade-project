// Keep the social links keyboard-accessible and give the X icon its own label.
document.querySelectorAll(".premium-social").forEach(link=>{
  link.addEventListener("pointerdown",()=>link.classList.add("pressed"));
  const clear=()=>link.classList.remove("pressed");
  link.addEventListener("pointerup",clear);
  link.addEventListener("pointerleave",clear);
  link.addEventListener("pointercancel",clear);
});
