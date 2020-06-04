/**
 * 系统入口
 */
define("src/index", [
  "pages/Map/index",
  "css!src/css/index"
], function (OneMap) {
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
    }
  }
  return Widget;
});
