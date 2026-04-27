let squareArea = document.querySelector("#squarearea");

let squareCount = parseInt(Math.random()*21)+30; //30-50
//make some var for a really big zIndex

let highestZ = 1; //Keeping track of highestZ-index

for (let i = 0; i<squareCount;i++){
    //make a square add
    let square = document.createElement("div");
    square.className = "square";
    square.style.left = parseInt(Math.random()*650)+"px";
    square.style.top = parseInt(Math.random()*250)+"px";
    square.style.backgroundColor = getRandomColor();
    //i can put a onclick and a function(this)
    squareArea.append(square);
}

function getRandomColor(){
    //make a color string? ->
    let letter = "0123456789ABCDEF";
    let color = "#";
    for(let i = 0;i <6; i++){
        color+=letter.charAt(parseInt(Math.random()*letter.length))
    }
    //return that string
    return color;
}
//HW 
//make a function to add 1 square
// make sure that let I set that as the onclick for thebutton


//function that add 1
function addSquare(){
    //make a square
    let square = document.createElement("div");
    square.className = "square";

    //random size for the 45-55 pixels
    let size = parseInt(Math.random()*11)+45;
    square.style.width = size+"px";
    square.style.height = size+"px";

    square.style.left = parseInt(Math.random()*650)+"px";
    square.style.top = parseInt(Math.random()*250)+"px";
    square.style.backgroundColor = getRandomColor();

    //clicking square brings it to front then cliking again delete its
    square.onclick = function(){
        if(parseInt(square.style.zIndex) === highestZ){
            square.remove();
        }
        else{
            highestZ++;
            square.style.zIndex = highestZ;
        }
    }

    squareArea.append(square);
}


//make a function that changes all the colors of all the squares
//make sure the button calls it

function changesColors(){
    //make an array
    let allSquares = document.querySelectorAll(".square");
    //for of loop or just do a reg for loop with index
    //change


    for(let square of allSquares){
        square.style.backgroundColor = getRandomColor();
    }
}

//attach functions to the buttons DO!