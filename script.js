const container = document.querySelector('#container');
const btn = document.querySelector("#btn-reset");



function createGrid(size){
    container.innerHTML = '';

    const totalWidth = container.clientWidth;
    const squareSize = totalWidth / size;

    // Fix: Loop runs size * size times
    for (let i = 0; i < size * size; i++){ 
        const square = document.createElement('div');
        square.classList.add('square');

        //initial opacity
        let currentOpacity = 0;
        square.style.opacity = currentOpacity;

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener('mouseover', () => {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);


            square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

            if (currentOpacity < 1){
                currentOpacity += 0.1;
                square.style.opacity = currentOpacity;
            }
        });

        container.appendChild(square);
    }
}

// 3. The Button Event Listener
btn.addEventListener('click', () => {
  let userChoice = prompt("How many squares per side? (Max 100)");
  
  // Convert string input to a number
  let size = parseInt(userChoice);

  // Validation: Check if it's a number and within 1-100
  if (size > 0 && size <= 100) {
    createGrid(size);
  } else {
    alert("Please enter a number between 1 and 100.");
  }
});

createGrid(16);