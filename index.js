let p1=true;
let count=0;
w=false;
let a=[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]];
let a1={
'1':[0,0],
'2':[0,1],
'3':[0,2],
'4':[1,0],
'5':[1,1],
'6':[1,2],
'7':[2,0],
'8':[2,1],
'9':[2,2]
}
function end(){
   for(i=1;i<10;i++){
      document.getElementById(i).disabled=true;
   }
}
function win(){
   if(a[0][0]!=-1 && a[0][0]==a[0][1]&&a[0][1]==a[0][2]){w=true;}
   else if(a[1][0]!=-1 && a[1][0]==a[1][1]&&a[1][1]==a[1][2]){w=true;} 
   else if(a[2][0]!=-1 && a[2][0]==a[2][1]&&a[2][1]==a[2][2]){w=true;}  
   else if(a[0][0]!=-1 && a[0][0]==a[1][0]&&a[1][0]==a[2][0]){w=true;}  
   else if(a[0][1]!=-1 && a[0][1]==a[1][1]&&a[1][1]==a[2][1]){w=true;}  
   else if(a[0][2]!=-1 && a[0][2]==a[1][2]&&a[1][2]==a[2][2]){w=true;}  
   else if(a[0][0]!=-1 && a[0][0]==a[1][1]&&a[1][1]==a[2][2]){w=true;}  
   else if(a[0][2]!=-1 && a[0][2]==a[1][1]&&a[1][1]==a[2][0]){w=true;}  
   if(w==true){
      if(p1==false)
      document.getElementById('win').textContent="Winner is PLAYER 1";
      else
      document.getElementById('win').textContent="Winner is PLAYER 2";
   end();
   }
}
function check(id){
   if(count==8){
   document.getElementById('win').textContent="TIE!! Game Over";
}
   const p=document.getElementById("players");
   const ele=document.getElementById(id);
   xyz= a1[id];
if(p1==true){
   p.textContent="Player 2"
   ele.textContent="X";
   document.body.style.backgroundColor="rgba(123, 93, 48, 1)";
   ele.style.backgroundColor="blanchedalmond";
   a[xyz[0]][xyz[1]]=1;
   p1= !p1;
   ele.disabled=true;
   count++;
}
else{
   p.textContent="Player 1"
   ele.textContent="O";
   document.body.style.backgroundColor="blanchedalmond";
   a[xyz[0]][xyz[1]]=0;
   p1= !p1;
   ele.disabled=true;
   count++;
}
win();
}

