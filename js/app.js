
$('#myCarousel1').carousel({
  interval: false,
});

$(document).ready(function(){
	$('#nav-icon1').click(function(){
		$(this).toggleClass('open');
	});
});

$(document).ready(function(){
  $('.navbar-toggler').collapse({toggle: false})
});

      // navigation ends here

      // nav animation

      TweenMax.from(".navbar-brand", 1, {
            delay: 0.4,
            y: -10,
            opacity: 0,
            ease: Expo.easeInOut
      })

      TweenMax.staggerFrom(".nav-item a", 1, {
            delay: 0.4,
            opacity: 0,
            ease: Expo.easeInOut
      }, 0.1);

      // nav animation ends

  // Trigger CSS animations on scroll.

jQuery(function($) {

  // Function which adds the 'animated' class to any '.animatable' in view
  var doAnimations = function() {

    // Calc current offset and get all animatables
    var offset = $(window).scrollTop() + $(window).height(),
        $animatables = $('.animatable');

    // Unbind scroll handler if we have no animatables
    if ($animatables.length == 0) {
      $(window).off('scroll', doAnimations);
    }

    // Check all animatables and animate them if necessary
		$animatables.each(function(i) {
       var $animatable = $(this);
			if (($animatable.offset().top + $animatable.height() - 700 ) < offset) {
        $animatable.removeClass('animatable').addClass('animated');
			}
    });

	};

  // Hook doAnimations on scroll, and trigger a scroll
	$(window).on('scroll', doAnimations);
  $(window).trigger('scroll');

});

$(document).ready(function() {
		$('.sidebar .secondary-main a[href^="#"]').on('click', function(e) {
				var target = $(this.hash);
				if (!target.length) {
						return;
				}

				e.preventDefault();
				$('html, body').stop().animate({
						scrollTop: target.offset().top
				}, 300, function() {
						location.hash = this.hash;
				}.bind(this));
		});
});

// secondary nav

function updateSidebarVisibility() {
		var sidebar = $('.sidebar');
		if (window.matchMedia("(max-width: 991.98px)").matches) {
				sidebar.stop(true, true).hide();
		} else if ($(window).scrollTop() >= 16) {
				sidebar.stop(true, true).fadeIn("fast");
		} else {
				sidebar.stop(true, true).fadeOut("fast");
		}
}

$(window).on('resize', updateSidebarVisibility);

$(window).scroll(function() {
		var scrollDistance = $(window).scrollTop();

		// Show/hide menu on scroll
		updateSidebarVisibility();

		// Assign active class to section links while scrolling
		var sectionLinks = $('.sidebar .secondary-main a[href^="#"]');
		var activeLink = sectionLinks.first();

		sectionLinks.each(function() {
				var section = document.getElementById(this.hash.slice(1));
				if (section && $(section).offset().top <= scrollDistance + 100) {
						activeLink = $(this);
				}
		});

		sectionLinks.removeClass('active');
		activeLink.addClass('active');
}).scroll();
