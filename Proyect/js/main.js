/*El objetivo de los comentarios del proyecto es yo ir realizando el pseudocógido para "adivinar"
que necesidades voy a tener (que funciones voy a utilizar, las diferentes variables que necesito etc)*/


/* Máximo de puntos posibles a repartir*/
const maxPoints = 15;

/* El personaje por defecto al iniciar la web*/
let currentCharacter = "warrior";

/* Los puntos iniciales de estadísticas*/
const stats = { health: 0, mana: 0, str: 0, int: 0 };

/*Aquí "vinculo" los distintos elementos que necesito con html para distribuir los distintos eventos.
Por un lado los 2 personajes que se cambian (guerrero y mago)
Por otro el characterContainer para el equipo que se moverá dentro y se posicionará en la "mano" 
del muñequito
EquipOptionsDiv para los diferentes equipos
RemainingStatPoints para la función de las estadísticas
*/
const characterContainer = document.getElementById("characterContainer");
const characterImg = document.getElementById("characterImg");
const equipOptionsDiv = document.getElementById("equipOptions");
const remainingStatPoints = document.getElementById("remainingPoints");

/* Rutas de equipo para cada arma de los personajes */
const equipment = {
  warrior: ["warriorsword", "warrioraxe", "warriorpolearm"],
  wizard: ["wizardwand", "wizardorb", "wizardcodex"]
};

const equipmentNames = {
  warriorsword: "Espada",
  warrioraxe: "Hacha",
  warriorpolearm: "Lanza",
  wizardwand: "Varita",
  wizardorb: "Orbe",
  wizardcodex: "Códice"
};


/* Para cambiar el fondo simplemente los distintos botones que lo switchean */
const changeBackground = (btn) => {
  const url = btn.dataset.bg;
  document.body.style.backgroundImage = `url('${url}')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundPosition = "center center";
};


/* Cambiar personaje entre mago y guerrero. Necesito una función que permita cambiar el personaje y
rehacerlo. Algo así como si está el guerrero por defecto, si pincho, se elimina y pone el mago. 
Y viceversa. Solo con un if */
const toggleCharacter = () => {
  const toggleBtn = document.getElementById("toggleCharacter");

  /* Si el personaje actual es guerrero, cambiamos al mago*/
  if (currentCharacter === "warrior") {
    currentCharacter = "wizard";
    characterImg.src = "img/wizardbase.png";
    characterContainer.classList.remove("warrior");
    characterContainer.classList.add("wizard");
    toggleBtn.innerHTML = "Cambiar a Guerrero";

  /* Si no, significa que está el mago, entonces cambiamos al guerrero*/
  } else {
    currentCharacter = "warrior";
    characterImg.src = "img/warriorbase.png";
    characterContainer.classList.remove("wizard");
    characterContainer.classList.add("warrior");
    toggleBtn.innerHTML = "Cambiar a Mago";
  }

  /* Actualizamos los botones de armas según el personaje*/
  updateEquipmentButtons();

  /* Ocultar todas las armas al cambiar personaje*/
  const allEquipment = characterContainer.querySelectorAll(".equipment-img");
  allEquipment.forEach(img => img.style.display = "none");
};


/* Mostrar botones de equipo según personaje*/
const updateEquipmentButtons = () => {

  equipOptionsDiv.innerHTML = "";

  /* Función para crear botones de las armas correspondientes según el personaje actual 
  con un evento onclick. Uso un for each para recorrer los equipos y "crear" los botones necesarios*/
  equipment[currentCharacter].forEach(item => {
    const btn = document.createElement("button");
    btn.className = "equip-option";
    btn.dataset.equip = item;
    btn.innerHTML = equipmentNames[item];
    btn.onclick = () => equipItem(btn);
    equipOptionsDiv.appendChild(btn);
  });
};


/* Cuando pulsamos un botón de arma, se crea (si no existe) la imagen correspondiente
y se muestra colocada en la mano del personaje */
const equipItem = (btn) => {
  const equipKey = btn.dataset.equip;

  // Ocultar todas las armas
  const allEquipment = characterContainer.querySelectorAll(".equipment-img");
  allEquipment.forEach(img => img.style.display = "none");

  /* Comprobar si ya existe la imagen del arma, por defecto no habrá nada*/
  let img = document.querySelector(`.${equipKey}-img`);

  /* Si no existe la imagen, la creamos y la añadimos al contenedor del personaje. Tengo que establecer
  las distintas posiciones como dije usando "console.dir(characterContainer) y así puedo colocarlas
  visualmente viendo donde están*/

  if (!img) {
    img = document.createElement("img");
    img.src = `img/${equipKey}.png`;
    img.alt = "equipo";
    img.className = `equipment-img ${equipKey}-img`;
    characterContainer.appendChild(img);
  }

  // Mostrar el arma seleccionada
  img.style.display = "block";
};


/*Para cambiar los valores con las flechas.
El total de puntos no puede pasar de 15 y el valor de cada stat puede subir o bajar
 modificando ese máximo.Utilizo una función similar a la del proyecto que ya hice*/

const changeStat = (stat, delta) => {
  let total = Object.values(stats).reduce((a, b) => a + b, 0);

  // Evita superar el máximo total permitido
  if (delta > 0 && total >= maxPoints) return;

  // Ajusta el valor del stat dentro del rango 0 - 15
  stats[stat] = Math.min(Math.max(stats[stat] + delta, 0), 15);

  // Actualiza el número visible en pantalla
  document.getElementById(`val-${stat}`).innerHTML = stats[stat];

  // Recalcula y muestra los puntos restantes
  total = Object.values(stats).reduce((a, b) => a + b, 0);
  remainingStatPoints.innerHTML = maxPoints - total;
};


// Mostrar botones de armas según el personaje inicial
updateEquipmentButtons();

// Aplicar el fondo por defecto al cargar la página
changeBackground({ dataset: { bg: "img/backgroundforest.png" } });
