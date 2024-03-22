export function Morpion(grid) {

    const morpion = document.createElement('table');
    morpion.id = 'morpion';
    var res = morpion;
    for (let i = 0; i < 3; i++) {
        var row = morpion.insertRow();
        for (let j = 0; j <= 2; j++) {
            let cell = document.createElement('td');
            cell.classList.add('cell');
            cell.style.border = "2px solid darkblue";
            cell.style.backgroundColor = "white";
            cell.dataset.x = j;
            cell.dataset.y = i;
            row.appendChild(cell); 
        }
        res.appendChild(row);

    }
    grid.append(res);
    var button = document.createElement('button');
    button.innerHTML = "Rejouer";
    button.onclick = () =>{
        console.log('reload');
        window.location.reload();
    }
    document.body.appendChild(button);

}