import { Winner } from "./Winner.js";
export class Player {


    Switch(turn) {
        this.turn = turn;
        return turn === 1 ? 0 : 1;

    }

    constructor(player, n) {
        this.turn = 0;
        this.player = player;

        var allcell = document.getElementsByTagName('td');
        Array.from(allcell).reverse().forEach(element => {
            element.addEventListener("click", () => {
                this.turn = this.Switch(this.turn);
                console.log('test');
                if (n === this.turn) {
                    Array.from(allcell).reverse().forEach(elem => {
                        if (elem.dataset.x === element.dataset.x) {
                            if (!element.hasChildNodes()) {
                                fill(element, player)
                                element.className = player;
                                var check = new Winner(element.dataset, player);
                            }
                        }
                    });
                }
                else {
                    console.log("It's not your turn");
                }

            });

        });

        function fill(elem, p) {
            if (p == 'rond') {
                var canva = document.createElement('canvas');
                var context = canva.getContext("2d");
                context.beginPath();
                context.lineWidth = "2";
                context.arc(50, 50, 50, 0, 2 * Math.PI);
                context.stroke();
                elem.appendChild(canva);
            }

            else if (p == 'croix') {
                var canvas = document.createElement('canvas');
                canvas.width = 150; 
                canvas.height = 150; 
                const ctx = canvas.getContext("2d");
                
                // Dessiner la croix
                ctx.beginPath();
                ctx.moveTo(50, 50); 
                ctx.lineTo(100, 100); 
                ctx.moveTo(100, 50);
                ctx.lineTo(50, 100);
                ctx.stroke(); 
                
                elem.appendChild(canvas); 
            }
            
        }


    }

}