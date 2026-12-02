export function generarCatalogo(n) {
  const palabrasTitulo = [
    "El",
    "La",
    "Los",
    "Las",
    "Casa",
    "Mundo",
    "Sueño",
    "Destino",
    "Silencio",
    "Olvido",
    "Amor",
    "Tiempo",
    "Vida",
    "Luz",
    "Sombra",
  ];

  const nombres = [
    "Gabriel",
    "Laura",
    "Mario",
    "Isabel",
    "Carlos",
    "Ana",
    "José",
    "María",
    "Andrés",
    "Sofía",
  ];

  const apellidos = [
    "García",
    "Mendoza",
    "Restrepo",
    "Rivera",
    "Franco",
    "Vallejo",
    "Rosero",
    "Pérez",
    "Gómez",
    "Martínez",
  ];

  const catalogo = [];
  const isbnUsados = new Set();

  // Genera un número aleatorio entre minimo y maximo
  function aleatorio(minimo, maximo) {
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
  }

  // Selecciona un elemento aleatorio de un arreglo
  function elegirElemento(arreglo) {
    return arreglo[aleatorio(0, arreglo.length - 1)];
  }

  // Genera un ISBN único de 13 dígitos
  function generarISBN() {
    let isbn;

    do {
      // Los ISBN pueden comenzar con 978
      let base = "978";

      // Genera 9 dígitos aleatorios adicionales
      for (let i = 0; i < 9; i++) {
        base += aleatorio(0, 9);
      }

      // Calcula el dígito de control del ISBN-13
      let suma = 0;

      for (let i = 0; i < 12; i++) {
        let digito = parseInt(base[i]);

        if (i % 2 === 0) {
          suma += digito;
        } else {
          suma += digito * 3;
        }
      }

      let control = (10 - (suma % 10)) % 10;

      isbn = base + control;
    } while (isbnUsados.has(isbn));

    isbnUsados.add(isbn);

    return isbn;
  }

  // Genera los libros solicitados
  for (let i = 0; i < n; i++) {
    let titulo =
      elegirElemento(palabrasTitulo) +
      " " +
      elegirElemento(palabrasTitulo) +
      " " +
      elegirElemento(palabrasTitulo);

    let autor = elegirElemento(nombres) + " " + elegirElemento(apellidos);

    let libro = {
      isbn: generarISBN(),
      titulo: titulo,
      autor: autor,
      anio: aleatorio(1900, 2026),
      prestamos: aleatorio(0, 500),
    };

    catalogo.push(libro);
  }

  return catalogo;
}
module.exports = { generarCatalogo };

