define('system/InitSystem', [
  "modules/Map",
  "system/InitFunction"
], function (ArcMap, InitFunction) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this._init();
  };
  Widget.prototype = {
    initPortal: null,
    _init: function () {
      var that = this;
      that.initMap();
      that.initFunction();
    },
    initMap: function () {
      window.Plat.mapView = new ArcMap({
        container: "map"
      }).mapView;
    },
    initFunction: function () {
      $.getJSON("app/config/systemConfig.json", function (json) {
        var functions = json.functions;
        var initFunction = new InitFunction();
        initFunction.init(functions);
      });
    }
  }
  return Widget;
});