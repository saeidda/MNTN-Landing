let non_con = document.getElementById("scroll")
let con_height = non_con.offsetHeight;

const isAnime = [];

window.addEventListener("scroll", () => {
  var scrollY = window.scrollY;

  if(isAnime[non_con] == null){
    isAnime[non_con] = false
  }
 if (scrollY >= non_con.offsetTop - con_height) {
    non_con.style.animation = "fade-opacity 3s 1 forwards";

    if(isAnime[non_con] != true){
        isAnime[non_con] = true
    }
  }else{

    if(isAnime[non_con] != false){
        isAnime[non_con] = false
    }
    non_con.style.animation = "fade-out-opacity 1s 1 forwards";
  }
});