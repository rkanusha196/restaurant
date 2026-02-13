

$(document).ready(function(){

// navbar scrolling

$(window).scroll(function(){
    $('nav').toggleClass('scrolled',$(this).scrollTop()>50);
  });

 

  // back to top btn

  $('#topBtn').click(function(){
    $('html,body').animate({scrollTop : 0},600);
});



});


// $(window).scroll(function(){{
//     if($(this).scrollTop()>40){
//         $('#topBtn').fadeIn();
//     }else{
//         $('#topBtn').fadeOut();
    
//     }
// }})


   



