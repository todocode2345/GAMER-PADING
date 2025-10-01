
  // Cambia ESTE número por tu número real en formato internacional (sin + ni espacios)
  const PHONE_NUMBER = '1234567890';
  const PREFILL = encodeURIComponent('Hola 👋, te contacto desde tu página. Necesito ayuda sobre...');

  function whatsappLink(number, text){
    return 'https://wa.me/' + number + '?text=' + text;
  }

  document.getElementById('btn-whatsapp').href = whatsappLink(PHONE_NUMBER, PREFILL);
  document.getElementById('floating-wa').href = whatsappLink(PHONE_NUMBER, PREFILL);

const chatBox = document.getElementById("chat-box");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", () => {
  const message = chatInput.value.trim();
  if (message !== "") {
    const msgElement = document.createElement("p");
    msgElement.textContent = "👤 Usuario: " + message;
    chatBox.appendChild(msgElement);
    chatInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});

const points = document.querySelectorAll('.map-point');
points.forEach(pt => {
  pt.addEventListener('click', () => {
    const title = pt.getAttribute('data-title');
    alert("Lugar: " + title);
  });
});

document.getElementById('comentarioForm').addEventListener('submit', function(e){
  e.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const mensaje = document.getElementById('mensaje').value;

  const comentario = document.createElement('p');
  comentario.innerHTML = `<strong>${usuario}:</strong> ${mensaje}`;
  document.getElementById('comentarios').appendChild(comentario);

  this.reset();
});
