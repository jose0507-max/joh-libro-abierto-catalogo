const catalogo = require('./muestra')

const showBooks = (catalogo) => {
  let firstFive = [];
  for (let i = 0; i < 5; i++) {
    firstFive.push(catalogo[i]);
  }
  let older;
  let newest;
  let totalPrestamos = 0;

  for (let i = 0; i < catalogo.length; i++) {
    totalPrestamos += catalogo[i].prestamos;
    newest = catalogo[0].anio;
    if (catalogo[i].anio > newest) {
      newest = catalogo[i].anio;
    }
    older = catalogo[0].anio;

    if (catalogo[i].anio < older) {
      older = catalogo[i].anio;
    }
  }

  return {firstFive, older, newest, totalPrestamos}
};

console.log(showBooks(catalogo));

