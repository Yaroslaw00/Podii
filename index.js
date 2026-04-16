const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (event) => {
  console.log(event);
  console.log(event.clientX + "px", event.clientY + "px");
  cursor.style.left = event.clientX + "px";
  cursor.style.top = event.clientY + "px";
});
