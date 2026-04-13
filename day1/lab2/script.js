
const canvas = document.querySelector("#myCanvas"); 
const ctx = canvas.getContext('2d');
const btn = document.getElementById("drawBtn");
const colorPicker = document.getElementById('colorPicker');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


function drawCircles() {
    const selectedColor = colorPicker.value;
    
    for(let i = 0; i < 150; i++) {
        
        const x = Math.random() * canvas.width; 
        const y = Math.random() * canvas.height;
        const radius = 20;
        
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = selectedColor;
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}


btn.addEventListener('click', drawCircles);