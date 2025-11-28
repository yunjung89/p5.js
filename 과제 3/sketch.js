  let y1,y2,y3,y4,y5,y6,brow_left1,brow_left2,brow_lefty,brow_right1,brow_right2,brow_righty, mouth1, mouth2, mouthy;
function setup() {
  createCanvas(600, 400);
  background('#FFFFE5');
  y1=190;
  y2=200;
  y3=210;
  y4=190;
  y5=200;
  y6=210;
  brow_left1=200;
  brow_left2=340;
  brow_lefty=135
  brow_right1=200;
  brow_right2=340;
  brow_righty=135;
  mouth1=0;
  mouth2=180;
  mouthy=205;
}function draw() {
  noStroke()
  fill('#FF8080')
  ellipse(300,150, 300, 300);
  //윗머리
  
  fill('#FF8080')
  rect(300,150,150,400)
  //오른쪽뒷머리
  
  fill('#FF8080')
  rect(150,150,150,400)
  //왼쪽뒷머리
  
  fill('#FFE5CC')
  rect(275,250,50,60)
  //목
  
  fill('#FFE5CC')
  ellipse(300, 150, 200, 220);
  //얼굴
  fill('#FFE5CC')
  ellipse(400, 170, 30, 40);
  //오른쪽귀
  
   fill('#FFE5CC')
  ellipse(200, 170, 30, 40);
  //왼쪽귀
  
  fill('#FF8080')
  arc(220, 40, 200, 200, radians(360), radians(110));
  //왼쪽앞머리
  
  fill('#FF8080')
  arc(400, 40, 200, 200, radians(80), radians(180));
  //오른쪽앞머리
  
  fill('#9999FF')
  rect(220,300,160,150)
  //몸
  
  fill('#9999FF')
  ellipse(220, 400, 70, 200);
  //왼쪽팔
    fill('#9999FF')
  ellipse(380, 400, 70, 200);
  //오른쪽팔
  
  fill('#804000')
  ellipse(260, 160, 30, 40);
  fill('#402000')
  ellipse(260, 160, 20, 30);
  fill(255,255,255);
  ellipse(257, 150, 8, 8);
  //왼쪽눈
  
  fill('#804000')
  ellipse(340, 160, 30, 40);
  fill('#402000')
  ellipse(340, 160, 20, 30);
  fill(255,255,255);
  ellipse(337, 150, 8, 8);
  //오른쪽눈
  
  fill('#FF4040');
  arc(300, mouthy, 70, 70, radians(mouth1), radians(mouth2));
  //입
  
  fill('#E0E0E0')
  circle(200, y1, 10);
  circle(200, y2, 10);
  circle(200, y3, 10);
  //왼쪽귀걸이
  
  fill('#E0E0E0')
  circle(400, y4, 10);
  circle(400, y5, 10);
  circle(400, y6, 10);
  //오른쪽귀걸이
  
  fill('#E0E0E0')
  ellipse(260, 300, 10, 10);
  ellipse(265, 310, 10, 10);
  ellipse(270, 320, 10, 10);
  ellipse(275, 330, 10, 10);
  ellipse(280, 340, 10, 10);
  ellipse(285, 350, 10, 10);
  ellipse(340, 300, 10, 10);
  ellipse(335, 310, 10, 10);
  ellipse(330, 320, 10, 10);
  ellipse(325, 330, 10, 10);
  ellipse(320, 340, 10, 10);
  ellipse(315, 350, 10, 10);
  fill('#00FFFF')
  ellipse(300, 360, 20, 20);
  //목걸이
  
  noFill();
  stroke('#400000');
  strokeWeight(3)
  arc(340, 170, 60, 60, radians(230),radians(310));
  //오른쪽눈꺼풀
  
  noFill();
  stroke('#400000');
  strokeWeight(3)
  arc(260, 170, 60, 60, radians(230),radians(310));
  //왼쪽눈꺼풀
  
  noFill();
  stroke('#400000');
  strokeWeight(2)
  arc(300, 180, 5, 15, radians(90),radians(270));
  //코
  
  noFill();
  stroke('#400000');
  strokeWeight(2)
  arc(260, brow_lefty, 65, 30, radians( brow_left1),radians(brow_left2));
  //왼쪽눈썹
  
  noFill();
  stroke('#400000');
  strokeWeight(2)
  arc(340, brow_righty, 65, 30, radians(brow_right1),radians(brow_right2));
  //오른쪽눈썹
  
  fill('#FFE5CC')
  noStroke();
  ellipse(300, 300, 50, 50);
  //티셔츠 위에 목
  
  fill('#FFC0C0')
  ellipse(240, 190, 30, 20);
  ellipse(360, 190, 30, 20);
  //볼터치
  
  if(keyIsPressed) {
    if (keyCode === DOWN_ARROW) {
      y1 += 3;
      y2 += 3;
      y3 += 3;
      y4 += 3;
      y5 += 3;
      y6 += 3;
  }
  }
  }

 function keyPressed() {
  
 }
 function mousePressed() {
  background('#606060');
   
}
 function keyPressed() {
  if (key === 'r') {
    brow_left1=0;
    brow_left2=135;
    brow_right1=45;
    brow_right2=180;
    brow_lefty=115;
    brow_righty=115;
    mouth1=180;
    mouth2=0;
    mouthy=235;
  } else if (key === 's') {
    saveGif('mySketch', 5);
  }
}