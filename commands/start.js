const { createPlayer, getPlayer } = require("../database/players");

module.exports = function(numero) {
  let player = getPlayer(numero);

  if (!player) {
    createPlayer(numero);
    return "🔥 Bem-vinda ao RPG!\nUse !classe guerreiro/mago/arqueiro";
  }

  return "Você já está cadastrada no jogo.";
};
