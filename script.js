(function() {
    // Tworzenie elementu script dla jQuery
    var script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js";
    script.onload = function() {
        // Tworzenie elementu script dla waitForImages
        var waitForImagesScript = document.createElement('script');
        waitForImagesScript.src = "https://cdnjs.cloudflare.com/ajax/libs/jquery.waitforimages/2.4.0/jquery.waitforimages.min.js";
        waitForImagesScript.onload = function() {
            // Twój oryginalny kod JS, który wymaga jQuery i waitForImages
            $('.flex-container').waitForImages(function() {
                $('.spinner').fadeOut();
            }, $.noop, true);

            $(".flex-slide").each(function() {
                $(this).hover(function() {
                    $(this).find('.flex-title').css({
                        transform: 'rotate(0deg)',
                        top: '10%'
                    });
                    $(this).find('.flex-about').css({
                        opacity: '1'
                    });
                }, function() {
                    $(this).find('.flex-title').css({
                        transform: 'rotate(90deg)',
                        top: '15%'
                    });
                    $(this).find('.flex-about').css({
                        opacity: '0'
                    });
                });
            });
        };
        // Dodanie wtyczki waitForImages do dokumentu
        document.head.appendChild(waitForImagesScript);
    };
    // Dodanie skryptu jQuery do dokumentu
    document.head.appendChild(script);
})();


document.addEventListener("DOMContentLoaded", function() {
  var toggleInfoButton = document.getElementById("toggle-info");
  var hideInfoDiv = document.getElementById("hide-info");
  var hideButton = document.getElementById("hide-button");

  toggleInfoButton.onclick = function() {
    hideInfoDiv.classList.add("show");
    toggleInfoButton.classList.add("hidden");
  };

  hideButton.onclick = function() {
    hideInfoDiv.classList.remove("show");
    toggleInfoButton.classList.remove("hidden");
  };
});
