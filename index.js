import {Morpion} from './modules/morpion.js';
import {Player} from "./modules/Player.js"

new Morpion(document.querySelector('#grid'));
var player1 = new Player("rond" , 0);
var player2 = new Player("croix", 1);
