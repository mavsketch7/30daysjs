function hideshow(btn) {
  
  const codebox = btn.parentElement.querySelector(".codebox");
  
  if (codebox.style.display === "block") {
    codebox.style.display = "none";
  } else {
    codebox.style.display = "block";
  }
}
