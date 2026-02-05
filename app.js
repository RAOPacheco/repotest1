const btn = document.getElementById('btn');
const status = document.getElementById('status');

// Al cargar la página, verificamos conexión leyendo un dato
db.collection("prueba").limit(1).get()
  .then(snapshot => {
    if (!snapshot.empty) {
      status.textContent = "Estado: Conectado a Firestore y hay datos.";
      console.log("Conexión a Firestore OK, datos encontrados:", snapshot.docs[0].data());
    } else {
      status.textContent = "Estado: Conectado a Firestore, pero no hay datos aún.";
      console.log("Conexión a Firestore OK, pero no hay datos aún.");
    }
  })
  .catch(error => {
    status.textContent = "Estado: Error al conectar con Firestore.";
    console.error("Error al conectar con Firestore:", error);
  });

btn.addEventListener('click', () => {
  db.collection("prueba").add({
    mensaje: "Hola desde Firebase",
    fecha: new Date()
  })
  .then(() => {
    alert("Dato enviado a Firestore correctamente!");
  })
  .catch((error) => {
    alert("Error al enviar dato: " + error);
  });
});
