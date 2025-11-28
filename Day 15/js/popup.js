$(function() {
  // botón que abre el popup
  $('#popups').on('click', function() {
    $('.popup').addClass('show');
  });

  // botón que cierra el popup
  $('.btn-pop').on('click', function() {
    $('.popup').removeClass('show');
  });

});
