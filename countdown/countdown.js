/*
 * Arreva Widget Library: Countdown v1.0.0
 * Works with legacy Liferay Web Content Display markup.
 * No dependencies or external network requests.
 *
 * Markup:
 * <div class="arreva-countdown" data-countdown-target="2027-03-04T00:00:00-05:00">
 *   <span data-countdown-days>0</span>
 *   <span data-countdown-hours>00</span>
 *   <span data-countdown-minutes>00</span>
 *   <span data-countdown-seconds>00</span>
 * </div>
 *
 * Backward-compatible with original #arreva-event-countdown and
 * #ac-days, #ac-hours, #ac-minutes, #ac-seconds.
 */
(function () {
  "use strict";
  var DEFAULT_TARGET = "2027-03-04T00:00:00-05:00";

  function text(root, attribute, legacyId, value) {
    var element = root.querySelector("[" + attribute + "]") ||
      root.querySelector("#" + legacyId);
    if (element) {
      element.textContent = value;
    }
  }

  function initialize(root) {
    if (root.getAttribute("data-countdown-running") === "true") {
      return;
    }

    var targetString = root.getAttribute("data-countdown-target") ||
      DEFAULT_TARGET;
    var target = new Date(targetString).getTime();
    if (isNaN(target)) {
      return;
    }

    root.setAttribute("data-countdown-running", "true");

    function update() {
      var remaining = Math.max(0, target - Date.now());
      text(root, "data-countdown-days", "ac-days",
        String(Math.floor(remaining / 86400000)));
      text(root, "data-countdown-hours", "ac-hours",
        ("0" + Math.floor((remaining % 86400000) / 3600000)).slice(-2));
      text(root, "data-countdown-minutes", "ac-minutes",
        ("0" + Math.floor((remaining % 3600000) / 60000)).slice(-2));
      text(root, "data-countdown-seconds", "ac-seconds",
        ("0" + Math.floor((remaining % 60000) / 1000)).slice(-2));

      if (remaining === 0 && root._arrevaCountdownInterval) {
        clearInterval(root._arrevaCountdownInterval);
        root._arrevaCountdownInterval = null;
      }
    }

    update();
    if (target > Date.now()) {
      root._arrevaCountdownInterval = setInterval(update, 1000);
    }
  }

  function scan() {
    var roots = document.querySelectorAll(
      ".arreva-countdown[data-countdown-target], #arreva-event-countdown"
    );
    for (var i = 0; i < roots.length; i++) {
      initialize(roots[i]);
    }
  }

  // Supports normal document loading and late-created widget markup.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scan);
  } else {
    scan();
  }
})();
