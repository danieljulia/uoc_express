function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Esperé ${ms}ms`), ms);
  });
}

esperar(2000)
  .then(resultado => {
    console.log(resultado);
    return esperar(1000);
  })
  .then(resultado => {
    console.log("siguiente", resultado);
  });