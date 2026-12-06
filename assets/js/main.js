(function ($) {
  "use strict";

  /* 1. Preloader */
  $(window).on('load', function () {
    $('#preloader-active').delay(350).fadeOut('slow');
    $('body').delay(350).css({
      'overflow': 'visible'
    });
  });

  /* 2. Sticky Header And Scroll UP */
  $(window).on('scroll', function () {
    var scroll = $(window).scrollTop();
    if (scroll < 400) {
      $(".header-sticky").removeClass("sticky-bar");
      $('#back-top').fadeOut(500);
    } else {
      $(".header-sticky").addClass("sticky-bar");
      $('#back-top').fadeIn(500);
    }
  });

  $('#back-top a').on("click", function () {
    $('body,html').animate({
      scrollTop: 0
    }, 800);
    return false;
  });

  /* 3. Data-background */
  $("[data-background]").each(function () {
    $(this).css("background-image", "url(" + $(this).attr("data-background") + ")");
  });

  /* 5. WOW active */
  if (typeof WOW === 'function') {
    new WOW().init();
  }

  /* 6. Pop Up Img (Gallery) */
  var popUp = $('.single_gallery_part, .img-pop-up');
  if (popUp.length && $.fn.magnificPopup) {
    popUp.magnificPopup({
      type: 'image',
      gallery: {
        enabled: true
      }
    });
  }

  /* 7. Gallery Hover Snake Overlay */
  if ($.fn.snakeify) {
    $(".snake").snakeify({
      speed: 200
    });
  }
})(jQuery);
