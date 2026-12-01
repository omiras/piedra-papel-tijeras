# Piedra, papel o tijeras

Abre [la demo del juego](https://demo.100jsprojects.com/rock-paper-scissors-game) para ver el comportamiento que debes reproducir. Después abre `index.html` en el navegador y completa `index.js`. No necesitas instalar dependencias.

## Objetivo

Al pulsar piedra, papel o tijeras, el ordenador elige una opción al azar. La página muestra quién ha ganado la ronda y actualiza el marcador correspondiente. Si hay empate, ningún marcador aumenta.

## Ayuda con la IA

Antes de preguntar a ChatGPT sobre este ejercicio, abre [AGENTS.md](AGENTS.md) y copia y pega el prompt completo en el chat. Después, cuéntale en qué paso te has atascado o pega el fragmento de código que quieres revisar. Así podrá guiarte con pistas mientras construyes tu propia solución.

## Pistas para resolverlo

1. **Identifica el estado.** Necesitas recordar los puntos del jugador y del ordenador. Puedes guardar ambos en variables que comiencen en `0`.
2. **Recupera el DOM.** Los botones tienen los ID `rock`, `paper` y `scissors`. El mensaje de la ronda va en `#result` y los puntos en `#user-score` y `#computer-score`. Usa `document.querySelector` para obtenerlos.
3. **Asocia los eventos.** Usa `addEventListener("click", ...)` para saber qué opción ha pulsado el jugador. Puedes llamar a una misma función pasando la opción elegida.
4. **Elige la jugada del ordenador.** Guarda las tres opciones en un array y selecciona un índice aleatorio. `Math.random()` produce un número entre `0` y `1`; `Math.floor()` permite convertirlo en un índice entero.
5. **Decide el resultado.** Primero comprueba el empate. Después analiza qué combinaciones hacen ganar al jugador: piedra vence a tijeras, papel vence a piedra y tijeras vence a papel. Si no se cumple ninguna, gana el ordenador.
6. **Actualiza la interfaz.** Incrementa solo el marcador del ganador y escribe el mensaje y los puntos nuevos con `textContent`.

## Recordatorios de JavaScript

```js
const boton = document.querySelector("#rock");
boton.addEventListener("click", function () {
  console.log("El jugador eligió piedra");
});
```

Para obtener un índice aleatorio de un array sin salir de sus límites:

```js
const opciones = ["rock", "paper", "scissors"];
const indice = Math.floor(Math.random() * opciones.length);
```

Prueba varias rondas de cada resultado. Comprueba especialmente que un empate no cambie los puntos y que el marcador siga acumulándose después de muchas partidas.
