define('pages/Dashboard/index', [
  "css!pages/Dashboard/index"
], function () {
  var Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
    },
  }
  return Widget;
});