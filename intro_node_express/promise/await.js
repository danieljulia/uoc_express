function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Esperé ${ms}ms`), ms);
  });
}

async function ejecutar() {
  const resultado1 = await esperar(2000);
  console.log(resultado1);

  const resultado2 = await esperar(1000);
  console.log("siguiente",resultado2);
}

ejecutar();
