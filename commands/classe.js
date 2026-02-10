const classes = require("../config/classes");
const { getPlayer } = require("../database/players");

module.exports = function(numero, args) {
  const player = getPlayer(numero);

  if (!player) return "Use !start primeiro.";

  const escolha = args[0];

  if (!classes[escolha]) {
    return "Classe inválida. Escolha: guerreiro, mago ou arqueiro.";
  }

  Object.assign(player, classes[escolha]);
  player.classe = escolha;

  return `Classe ${escolha} escolhida!`;
};
