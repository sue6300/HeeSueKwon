/* stage.js — home first screen only.
 * The opening film (the designer's video background) fades on the first
 * mousemove / touchmove. The Upcoming / Live Stage ticker and the white
 * language switch give way with it, so the page returns to the original
 * black-on-white format.
 */
(function () {
    var ticker = document.getElementById('stage-ticker');
    var body = document.body;
    var home = body && body.classList.contains('home');
    if (!home) return;

    var left = false;
    function leave() {
        if (left) return;
        left = true;
        window.setTimeout(function () {
            body.classList.add('stage-video-off');
            if (ticker) ticker.classList.add('is-gone');
            window.setTimeout(function () {
                if (ticker && ticker.parentNode) ticker.parentNode.removeChild(ticker);
            }, 2600);
        }, 500);
    }

    document.addEventListener('mousemove', leave, { passive: true });
    document.addEventListener('touchmove', leave, { passive: true });
    document.addEventListener('touchstart', leave, { passive: true });
})();
