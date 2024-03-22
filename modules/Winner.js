export class Winner {

    constructor(coor, player) {
        var diag1 = [];
        // var diag2 = [];
        var coll = this.getColumn(coor);
        var row = this.getRow(coor);
        var diag = this.getdiag(diag1, coor.x, coor.y)
        console.log(diag);
        this.verif(coll, player);
        this.verif(row, player);
    }

    getColumn(coor) {
        var td = document.getElementsByTagName('td');
        var coll = [];
        Array.from(td).forEach(element => {
            if (element.dataset.x === coor.x) {
                coll.push(element);
            }
        });
        return coll;
    }

    getRow(coor) {
        var row = []
        var td = document.getElementsByTagName('td');
        Array.from(td).forEach(element => {
            if (element.dataset.y === coor.y) {
                row.push(element);
            }
        });
        return row;
    }

    getdiag(diag, x, y) {

        var td = document.getElementsByTagName('td');
        Array.from(td).forEach(element => {
            if (element.dataset.x === x + 1 && element.dataset.y === y + 1 ||
                element.dataset.x === x + 2 && element.dataset.y === y + 2) {
                console.log('diag' + x)
                diag.push(...element);
            };
        })

        return diag;
    }



    verif(v, player) {
        var w = 0;
        Array.from(v).forEach(element => {
            console.log(w + element.className);
            if (element.className === player && w < 2) {
                w++
                console.log(w);
            }
            else if (element.className != player) {
                w = 0
            }
            else if (w === 2) {
                console.log("vous avez gagnez");
                alert("The winner is player " + player);
                window.location.reload();
            }

        })

    }

}