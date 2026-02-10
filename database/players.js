const players = {};

function createPlayer(numero) {
  players[numero] = {
    numero,
    classe: null,
    nivel: 1,
    xp: 0,
    hp: 100
  };
}

function getPlayer(numero) {
  return players[numero];
}

module.exports = { createPlayer, getPlayer };
