
 let arrItems=document.getElementsByClassName("items");
 
let arrValue = new Array(4); // Create an array with 4 rows

for (let i = 0; i < arrValue.length; i++) {
    arrValue[i] = new Array(4).fill(0); // Create 4 columns for each row
}
let scorecard=document.getElementById("scorecard");

function sumArray(array){
    let result=0;
    for (let i= 0; i < array.length; i++) {
        for (let j= 0; j< array.length; j++) {
            result+=array[i][j];
        }
    }
    return result;
}
function upShift(array) {
    for (let c = 0; c < array[0].length; c++) { // Iterate through each column
        let merged = new Array(array.length).fill(false); // Track merged cells

        for (let r = 1; r < array.length; r++) { // Start from the second row
            if (array[r][c] !== 0) { // Only process non-zero cells
                let currentRow = r;

                while (currentRow > 0 && array[currentRow - 1][c] === 0) {
                    // Move tile up if the cell above is empty
                    array[currentRow - 1][c] = array[currentRow][c];
                    array[currentRow][c] = 0;
                    currentRow--;
                }

                if (currentRow > 0 && array[currentRow - 1][c] === array[currentRow][c] && !merged[currentRow - 1]) {
                    array[currentRow - 1][c] *= 2;
                    array[currentRow][c] = 0;
                    merged[currentRow - 1] = true; // Mark the cell as merged
                }
            }
        }
    }
     
    generaterandom(array);
    updateDOM(array);
    scorecard.innerHTML=sumArray(array);
}

function downShift(array) {
    for (let c = 0; c < array[0].length; c++) { // Iterate through each column
        let merged = new Array(array.length).fill(false); // Track merged cells

        for (let r = array.length - 2; r >= 0; r--) { // Start from the second-to-last row
            if (array[r][c] !== 0) { // Only process non-zero cells
                let currentRow = r;

                while (currentRow < array.length - 1 && array[currentRow + 1][c] === 0) {
                    // Move tile down if the cell below is empty
                    array[currentRow + 1][c] = array[currentRow][c];
                    array[currentRow][c] = 0;
                    currentRow++;
                }

                if (currentRow < array.length - 1 && array[currentRow + 1][c] === array[currentRow][c] && !merged[currentRow + 1]) {
                    array[currentRow + 1][c] *= 2;
                    array[currentRow][c] = 0;
                    merged[currentRow + 1] = true; // Mark the cell as merged
                }
            }
        }
    }

    generaterandom(array);
    updateDOM(array);
    scorecard.innerHTML=sumArray(array);
}

function leftShift(array) {
    for (let r = 0; r < array.length; r++) { // Iterate through each row
        let merged = new Array(array[0].length).fill(false); // Track merged cells

        for (let c = 1; c < array[r].length; c++) { // Start from the second column
            if (array[r][c] !== 0) { // Only process non-zero cells
                let currentCol = c;

                while (currentCol > 0 && array[r][currentCol - 1] === 0) {
                    // Move tile left if the cell to the left is empty
                    array[r][currentCol - 1] = array[r][currentCol];
                    array[r][currentCol] = 0;
                    currentCol--;
                }

                if (currentCol > 0 && array[r][currentCol - 1] === array[r][currentCol] && !merged[currentCol - 1]) {
                    array[r][currentCol - 1] *= 2;
                    array[r][currentCol] = 0;
                    merged[currentCol - 1] = true; // Mark the cell as merged
                }
            }
        }
    }

    generaterandom(array);
    updateDOM(array);
    scorecard.innerHTML=sumArray(array);
}

function rightShift(array) {
    for (let r = 0; r < array.length; r++) { // Iterate through each row
        let merged = new Array(array[0].length).fill(false); // Track merged cells

        for (let c = array[r].length - 2; c >= 0; c--) { // Start from the second-to-last column
            if (array[r][c] !== 0) { // Only process non-zero cells
                let currentCol = c;

                while (currentCol < array[r].length - 1 && array[r][currentCol + 1] === 0) {
                    // Move tile right if the cell to the right is empty
                    array[r][currentCol + 1] = array[r][currentCol];
                    array[r][currentCol] = 0;
                    currentCol++;
                }

                if (currentCol < array[r].length - 1 && array[r][currentCol + 1] === array[r][currentCol] && !merged[currentCol + 1]) {
                    array[r][currentCol + 1] *= 2;
                    array[r][currentCol] = 0;
                    merged[currentCol + 1] = true; // Mark the cell as merged
                }
            }
        }
    }

    generaterandom(array);
    updateDOM(array);
    scorecard.innerHTML=sumArray(array);
}

function generaterandom(array) {
    let blankArray = [];
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array[i].length; j++) {
            if (array[i][j] === 0) {
                blankArray.push(i * 4 + j);
            }
        }
    }
    if (blankArray.length === 0) return; // No empty cells

    let randomnum = Math.floor(Math.random() * blankArray.length);
    let row = Math.floor(blankArray[randomnum] / 4);
    let col = blankArray[randomnum] % 4;
    array[row][col] = 2; // Place a new tile with value 2
}
function changeColor() {
    for (let index = 0; index < arrValue.length; index++) {
        for (let j = 0; j < arrValue[index].length; j++) {
            let value = arrValue[index][j];
            let element = arrItems[index * 4 + j];
            // Reset background color and text color
            element.style.backgroundColor = "";
            element.style.color = "";
            if (value === 2) {
                element.style.backgroundColor = "#CDF5FD";
            } else if (value === 4) {
                element.style.backgroundColor = "#A0E9FF";
            } else if (value > 4 && value <= 64) {
                element.style.backgroundColor = "#00A9FF";
            } else if (value > 64 && value <= 1024) {
                element.style.backgroundColor = "#1230AE";
                element.style.color = "white";
            } else if (value === 2048) {
                element.style.backgroundColor = "black";
                element.style.color = "white";
                alert("You Won!!1");
            }
        }
    }
}

function updateDOM(array) {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array[i].length; j++) {
            arrItems[i * 4 + j].innerHTML = array[i][j] === 0 ? '' : array[i][j];
        }
    }
    changeColor(); // Update colors after updating DOM
}
// Your existing event listener and other functions
document.addEventListener("keyup", function(event) {
    switch (event.key) {
        case "ArrowUp":
            upShift(arrValue);
            break;
        case "ArrowDown":
            downShift(arrValue);
            break;
        case "ArrowLeft":
            leftShift(arrValue);
            break;
        case "ArrowRight":
            rightShift(arrValue);
            break;
        default:
            break;
    }
});

