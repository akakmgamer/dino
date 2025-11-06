var sound1=new Audio("jmp.wav");
var sound2=new Audio("die.mp3");
var jumping=false;
var player=document.querySelector(".player");
var obstacle=document.querySelector(".obstacle");
var body=document.querySelector("body");
var cnt=document.querySelector(".container");
var h1=document.querySelector("h1");
var score=0;
var allow_move=false;

function st(){
    if(allow_move==false){
        obstacle.style.left=100+"%";
        player.style.left=5+"%";
        allow_move=true;
        obstacle.classList.add("start");
        score=0;
    }else{
         forjump();
    }
}


   var player_width=parseInt(window.getComputedStyle(player).width);
body.addEventListener("keydown",function(e){
    if(e.keyCode==82){
        obstacle.style.left=100+"%";
        player.style.left=5+"%";
        allow_move=true;
        obstacle.classList.add("start");
        score=0;
    }
     var player_left=parseInt(window.getComputedStyle(player).left);
     var container=parseInt(window.getComputedStyle(cnt).width); 
     if(allow_move==true){
     
    if(e.keyCode==38||e.keyCode==32||e.keyCode==75){
        forjump();
    }else if(e.keyCode==76){
          if(player_left-player_width<container){
        player.style.left=player_left+10+"px";
          }else{player.style.left=-player_width+"px";}
    }else if(e.keyCode==74){
      if(player_left>-player_width){
        player.style.left=player_left-10+"px";
      }else{player.style.left=container+player_width+"px";

      }
    }
    }});

function forjump(){
    if(jumping==false){
        jumping=true;
        sound1.play();
    player.classList.add("jump");
    setTimeout(
        function(){
        player.classList.remove("jump");jumping=false;
    }
    
    ,1500);
}
}

setInterval(function(){
    var player_left=parseInt(window.getComputedStyle(player).left)+player_width;
    var obs_left=parseInt(window.getComputedStyle(obstacle).left);
       var player_right=parseInt(window.getComputedStyle(player).right)+player_width;
    var obs_right=parseInt(window.getComputedStyle(obstacle).right);
    var player_bottom=parseInt(window.getComputedStyle(player).bottom);
    var obs_bottom=parseInt(window.getComputedStyle(obstacle).height);
    if(player_left>obs_left&&player_bottom<obs_bottom&&player_right>obs_right){
        if(allow_move==true){
        end(obs_left);
        }
    }
},10);

var position;

function end(position){
h1.innerHTML=`Lost!Score:${score}`;
allow_move=false;
sound2.play();
obstacle.classList.remove("start");
obstacle.style.left=position;
}


setInterval(function(){
    if(allow_move==true){
score=score+2;
h1.innerHTML=`Score:${score}`;
    }
},1000)