define('system/InitFunction', [
  "dojo/_base/lang"
], function (lang) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
  };
  Widget.prototype = {
    init: function (functions) {
      this.initWidget(functions);
    },
    initWidget: function (functions) {
      $.each(functions, function (i, item) {
        require([item.uri], lang.hitch(this, function (widget) {
          window.Plat.Widgets[item.code] = new widget({
            mapView: window.Plat.mapView,
            config: item.params
          });
        }));
      });
    }
  }
  return Widget;
});