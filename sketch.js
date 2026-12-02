let moveX = 0;
let moveY = 0;

let bgColor;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(100,100,25);

  push();
  translate(moveX, moveY);

  rect(0,0,100,100);
//  rect(25,25,100,100);
//  rect(50,50,100,100);
//  rect(75,75,100,100);
//  rect(100,100,100,100);  
//  rect(125,125,100,100);
//  rect(150,150,100,100);
//  rect(175,175,100,100);
//  rect(200,200,100,100);
//  rect(225,225,100,100);
//  rect(250,250,100,100);
//  rect(275,275,100,100);
//  rect(300,300,100,100);
//  rect(325,325,100,100);
//  rect(350,350,100,100);

  rect(0,115,25,25);
  rect(75,115,25,25);
  
  rect(130,95,50,50);
  
  rect(0,150,100,100);
  rect(0,300,100,100);
  rect(5,265,25,25);
  rect(225,5,25,25);
  rect(75,265,25,25);
  
  rect(200,0,100,100);
  rect(200,150,100,100);
  rect(200,300,100,100);
  
  rect(130,270,50,50);
  rect(330,270,50,50);
  rect(330,95,50,50);
  
  rect(205,115,25,25);
  rect(275,115,25,25);

  rect(205,265,25,25);
  rect(275,265,25,25);
  
//  text("X: " + mouseX, 10,10);
//  text("Y:" + mouseY, 10,50);
  

  pop();

  moveX +=2;

   if (moveX > width) {
   moveX = -250;
  }

//  if (mouseIsPressed === true) {
 //   rect(0,0,mouseX,mouseY);
 //   rect(25,25,mouseX,mouseY);
//    rect(50,50,mouseX,mouseY);
//    rect(75,75,mouseX,mouseY);
 //   rect(100,100,mouseX,mouseY);
 //   rect(125,125,mouseX,mouseY);
 //   rect(150,150,mouseX,mouseY);
 //   rect(175,175,mouseX,mouseY);
 //   rect(200,200,mouseX,mouseY);
 //   rect(225,225,mouseX,mouseY);
 //   rect(250,250,mouseX,mouseY);
//    rect(275,275,mouseX,mouseY);
//    rect(300,300,mouseX,mouseY);
 //   rect(325,325,mouseX,mouseY);
//    rect(350,350,mouseX,mouseY);


 
  }