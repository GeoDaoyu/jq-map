/**
 * 系统入口
 */
define("src/index", [
  "pages/Map/index",
  "pages/Header/index",
  "pages/MenuTree/index",
  "css!src/css/index"
], function (OneMap, Header, MenuTree) {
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
      new Header();
      new MenuTree();
    }
  }
  return Widget;
});
