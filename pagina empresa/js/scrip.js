document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnCalcular");
  const resultado = document.getElementById("resultado");
  const nombree = document.getElementById("nombree");
  const aguinaldoo = document.getElementById("aguinaldoo"); 
  const totalSpan = document.getElementById("total");       

  btn.addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value;
    const sueldo = +document.getElementById("sueldo").value;
    const meses = +document.getElementById("meses").value;

    const años = Math.floor(meses / 12);
    const extrasAños = Math.min(años * 2000, 10000);
    const extrasMeses = (meses % 12) * 100;
    const aguinaldo = extrasAños + extrasMeses;
    const total = sueldo + aguinaldo;

    resultado.style.display = "block";
    nombree.textContent = nombre;
    aguinaldoo.textContent = aguinaldo.toLocaleString();
    totalSpan.textContent = total.toLocaleString();
  });
});
