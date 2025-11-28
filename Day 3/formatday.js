function formatDate() {
  let now = new Date();

  let year = now.getFullYear();
  let month = now.getMonth() + 1; // meses empiezan en 0
  let day = now.getDate();
  let hour = now.getHours();
  let minutes = now.getMinutes();

  // Formatos sin padStart
  let format1 = `${year}-${month}-${day} ${hour}:${minutes}`;
  let format2 = `${day}-${month}-${year} ${hour}:${minutes}`;
  let format3 = `${day}/${month}/${year} ${hour}:${minutes}`;

  console.log("YYYY-MM-DD HH:mm →", format1);
  console.log("DD-MM-YYYY HH:mm →", format2);
  console.log("DD/MM/YYYY HH:mm →", format3);
}