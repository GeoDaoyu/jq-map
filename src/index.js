/**
 * 系统入口
 */
define("src/index", [
  "pages/Map/index",
  "pages/PageControl",
  "css!src/css/index"
], function (OneMap, PageControl) {
  const Widget = function (options) {
    this.options = $.extend({}, options);
    this._init();
  };
  Widget.prototype = {
    _init: function () {
      window.Plat.mapView = new OneMap().mapView;
      window.Plat.mapView.when(() => {
        this._initPages();
      });
    },
    _initPages: function () {
      const pages = window.Plat.pages;
      pages.forEach((item) => {
        require([`${item.uri}/index`], function (Widget) {
          new Widget();
        });
      });
      setTimeout(function() {
        PageControl.render(0);
      }, 1000);
    }
  }
  return Widget;
});
