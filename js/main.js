
// scrollIndicator

  const indicator = document.getElementById("scrollIndicator");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      indicator.classList.add("hidden");
    } else {
      indicator.classList.remove("hidden");
    }
  });




// Para contar o numero de resultados já alcançados

document.addEventListener("DOMContentLoaded", () => {

  const counters = document.querySelectorAll(".contador");
  const section = document.getElementById("resultados");

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.dataset.value;
      const duration = 2000;
      let startTime = null;

      function update(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const value = Math.floor(progress * target);

        counter.textContent = "+" + value;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = "+" + target;

          // ativa o efeito de zoom no final
          counter.classList.add("zoom-final");

          // remove a classe depois da animação (para poder repetir)
          setTimeout(() => {
            counter.classList.remove("zoom-final");
          }, 400);
        }
      }

      requestAnimationFrame(update);
    });
  }

  function resetCounters() {
    counters.forEach(counter => {
      counter.textContent = "+0";
    });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        resetCounters();
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(section);

});


// Para conectar ao google excell - para receber os formularios


const endpoint = "https://script.google.com/macros/s/AKfycbw9fpiw5p2Z7haTCP_WWN12a4ubiAyNL06ayrTSZ-TMiO1vWqPX_HqIwQwnu_0xITnWLA/exec";

const form = document.getElementById("form-consulta");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const data = {
    nome_completo: formData.get("nome_completo"),
    numero: formData.get("numero"),
    email: formData.get("email"),
    tipo_de_servico: formData.get("tipo_de_servico"),
    mensagem: formData.get("mensagem")
  };

  fetch(endpoint, {
    method: "POST",
    mode: "no-cors",   // 🔑 isto resolve o CORS
    body: JSON.stringify(data)
  });

  const msgDiv = document.getElementById("form-msg");
msgDiv.style.display = "block";
msgDiv.textContent = "Obrigado! Recebemos a sua solicitação. Entraremos em contacto brevemente.";

  form.reset();
});


//
