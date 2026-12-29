// Local copy only: the AAN backend (/isapi_xml.php) is not here.
// Inventory requests get the snapshot; every other backend call is dropped.
(function ($) {
  var LIVE = 'https://www.autopronashville.com';
  ['get', 'post'].forEach(function (method) {
    var original = $[method];
    $[method] = function (url) {
      if (typeof url !== 'string' || !/isapi_xml\.php|error_log\.php/.test(url)) return original.apply(this, arguments);
      var d = $.Deferred();
      if (method === 'get' && /module=inventory/.test(url)) d.resolve(JSON.parse(JSON.stringify(window.INVENTORY_SNAPSHOT)));
      return d.promise();
    };
  });
  // Vehicle cards open the live vehicle page instead of the AJAX overlay.
  $(function () {
    window.getDetailed = getDetailed = function (e, link) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      window.open(LIVE + link, '_blank', 'noopener');
    };
  });
})(jQuery);

// Preview only: mark the holiday video popup as already seen so it does not cover the page.
try { sessionStorage.setItem('apnHolidayVideo2026', '1'); } catch (e) {}
