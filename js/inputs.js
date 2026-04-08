const STORAGE_KEY = "comentarios";

    function cargar() {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    }

    function guardar(data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function tiempoTranscurrido(ms) {
      const s = Math.floor(ms / 1000);
      const m = Math.floor(s / 60);
      const h = Math.floor(m / 60);
      const d = Math.floor(h / 24);

      if (d > 0) return `${d} día(s)`;
      if (h > 0) return `${h} hora(s)`;
      if (m > 0) return `${m} minuto(s)`;
      return `${s} segundo(s)`;
    }

    function render() {
      const cont = document.getElementById("listaComentarios");
      cont.innerHTML = "";

      const data = cargar();
      const now = Date.now();

      data.forEach((c, i) => {
        const div = document.createElement("div");
        div.className = "comment";

        const texto = document.createElement("div");
        texto.textContent = c.texto;

        const meta = document.createElement("div");
        meta.className = "meta";

        const fin = c.fechaFin ?? now;
        const duracion = fin - c.fechaInicio;

        meta.textContent = tiempoTranscurrido(duracion);

        if (c.fechaFin) {
          meta.classList.add("finalizado");
          meta.textContent += " se demoró";
        }

        div.appendChild(texto);
        div.appendChild(meta);

        if (!c.fechaFin) {
          const btn = document.createElement("button");
          btn.textContent = "Recibí las fotos";
          btn.onclick = () => finalizar(i);
          div.appendChild(btn);
        }

        cont.appendChild(div);
      });
    }

    function agregarComentario() {
      const input = document.getElementById("inputComentario");
      const texto = input.value.trim();
      if (!texto) return;

      const data = cargar();

      data.push({
        texto,
        fechaInicio: Date.now(),
        fechaFin: null
      });

      guardar(data);
      input.value = "";
      render();
    }

    function finalizar(index) {
      const data = cargar();
      if (!data[index].fechaFin) {
        data[index].fechaFin = Date.now();
        guardar(data);
        render();
      }
    }

    setInterval(render, 1000);

    render();