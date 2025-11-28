function setup(){
  createCanvas(600, 400);
}

  
function draw() {

  background('#E5FFFF');
  fill('#B2B2FF');
  stroke('#8080FF');
  strokeWeight(8);
  triangle(10, 10, 550, 50, 320, 370);
  //보라색 삼각형
  
  fill('#FFC080	')
  stroke('#FF8000');
  strokeWeight(6);
  quad(20, 70, 500, 20, 470, 350, 50, 200);
  //주황색 사각형
  
  push(); 
  translate(100, 100); 
  
  let scaleAmount = 1 + sin(frameCount * 0.1) * 0.05;
  scale(scaleAmount);
  
  fill('#C00000'); 
  noStroke(); 
  ellipse(100, 100, 150, 150); 
  
  fill('#663333');
  noStroke(); 
  triangle(100, 30, 80, 5, 120, 5);
  pop();
  //사과
  
 let jumpY = abs(sin(frameCount * 0.1)) * -20; 

  push();
  translate(0, jumpY);

  fill(255, 0, 0);
  noStroke();
  triangle(200, 200, 300, 300, 100, 300);

  fill('#006600');
  quad(100, 300, 300, 300, 300, 330, 100, 330);
  
  fill('#006600	');
  quad(100, 300, 300, 300, 300, 330, 100, 330);

  fill('#191919	');
  noStroke(); 
  ellipse(200,250,10);
  
  fill('#191919	');
  noStroke(); 
  ellipse(160,280,10);
  
  fill('#191919	');
  noStroke(); 
  ellipse(220,270,10);
  
  fill('#191919	');
  quad(150, 300, 180, 300, 180, 330, 150, 330);
  
  fill('#191919	');
  quad(220, 300, 250, 300, 250, 330, 220, 330);
pop();
  //수박
  
  let timer = millis() % 3000;
  let progress = timer / 3000;
  let freshColor = color('#FFC0E0');
  let rottenColor = color('#5D4037');
  let peachColor = lerpColor(freshColor, rottenColor, progress);

  let peachSize = 230 * (1 - progress);

  stroke('#FF80C0');
  strokeWeight(5);
  fill(peachColor);
  ellipse(400, 150, peachSize, peachSize); 

  let peachTop = 150 - (peachSize / 2);

  fill('#663333');
  noStroke();
  
  if (peachSize > 20) {
    triangle(400, peachTop, 420, peachTop - 20, 380, peachTop - 20);
  }
  //복숭아
  
  stroke('#808080');
  strokeWeight(5);
  fill('#999999');
  noStroke(); 
  quad(500, 280, 510, 280, 510, 310, 500, 310);
  
   stroke('#808080');
   strokeWeight(5);
   fill('#999999');
  noStroke(); 
  quad(530, 280, 540, 280, 540, 310, 530, 310);
  
  stroke('#808080');
  strokeWeight(5);
  fill('#999999');
  noStroke(); 
  quad(560, 280, 570, 280, 570, 310, 560, 310);
  
  stroke('#808080');
  strokeWeight(5);
  fill('#999999');
  noStroke(); 
  quad(500, 310, 570, 310, 570, 330, 500, 330);
  
  stroke('#808080');
  strokeWeight(5);
  fill('#999999');
  noStroke(); 
  quad(530, 280, 540, 280, 540, 310, 530, 310);
  
  stroke('#808080');
  strokeWeight(5);
  fill('#999999');
  noStroke(); 
  quad(530, 330, 540, 330, 540, 370, 530, 370);
  //포크
  
  let mouthAngle = map(sin(frameCount * 0.2), -1, 1, 0, 0.8);
  fill('#FFFF00');
  arc(50, 230, 80, 80, mouthAngle, radians(270) + mouthAngle);
  
  fill('#008000');
  arc(50, 55, 50, 50, 0, HALF_PI);
  //팩맨
  
  
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}