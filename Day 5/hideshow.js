function hideshow(btn) {
  // buscamos el .codebox que está dentro de la misma "card"
  const codebox = btn.parentElement.querySelector(".codebox");
  
  if (codebox.style.display === "block") {
    codebox.style.display = "none";
  } else {
    codebox.style.display = "block";
  }
}