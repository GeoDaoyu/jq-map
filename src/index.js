/**
 * 系统入口
 */
define("src/index", [
  "pages/Map/index",
  "css!src/css/index",
  "css!src/css/common"
], function (OneMap, lang) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this._init();
  };
  Widget.prototype = {
    _init: function () {
      var that = this;
      window.Plat.mapView = new OneMap().mapView;
      window.Plat.mapView.when(function () {
        that._initPages();
        setTimeout(function () {
          $("#loading-page").fadeOut("slow", function () {
            $(this).remove();
          });
        }, 3000);
      });
    },
    _initPages: function () {
      var pages = window.Plat.pages;
      $.each(pages, function (i, item) {
        require([item.uri + '/index'], function (Widget) {
          new Widget();
        });
      });
    }
  }
  return Widget;
});
