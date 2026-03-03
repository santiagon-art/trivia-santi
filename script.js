function verifRespuesta(pregunta, result) {
  let respuesta = document.querySelector(`input[name="${pregunta}"]:checked`);
  let resultado = document.querySelector(result);
  resultado.style.display = "block";
  
  
  
  
  
  
  
  
  
  
  
  
  

  if (respuesta.value === "correcto") {
    resultado.innerText = "Correcto"}
  else {
    resultado.innerText = "Incorrecto" }
}
sigPregunta();
    //puntos += 1;
    //textoPuntos.innerText = `Puntos: ${puntos}`;































































25
   <input type = "radio" name = "p2" value = "incorrecto">
26
   <lable> Juego</input> <br>
27
   <input type = "radio" name = "p2" value = "incorrecto">
28
   <lable> Como</input> <br>
29
   <button onclick = "verifRespuesta('p2', '#result2')"> Chequear respuesta </button>
30
   <div class="result" id="result2"></div>
31
   
32
  </div>
33
   
34
   
35
 </div>
36
</body>
37
</html>
CSS

CSS Options
//Variables para movimiento de preguntas
var currentQ = 0;
const questions = document.querySelectorAll(".contenedor");

// Mostrar solo la primera pregunta
questions.forEach((q, index) => {
  if (index !== 0) {
    q.style.display = "none";
  }
});


//Aparecer siguiente pregunta
function sigPregunta() {
  questions[currentQ].classList.add("fade-out");
  setTimeout(() => {
    if (currentQ < questions.length - 1) {
      questions[currentQ].style.display = "none";
      currentQ++;
      questions[currentQ].classList.add("slide-left");
      questions[currentQ].style.display = "block";
    } else {
      textoPuntos.innerText = `Puntaje final: ${puntos}/${questions.length}`;
      textoPuntos.classList.add("glowing");
      if (puntos === questions.length) {
        fullMarks.style.display = "block";
      } else {
        //retry.style.display = "block";
      }
    }
  }, "2000");
}