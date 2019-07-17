define('pages/Dashboard/index', [
  'components/LeftBar/index',
  'components/RightBar/index',
  'components/BottomBar/index',
  "css!pages/Dashboard/normalize",
  "css!pages/Dashboard/component",
  "css!pages/Dashboard/custom",
], function (LeftBar, RightBar, BottomBar) {
  var Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      new LeftBar();
      new RightBar();
      new BottomBar();
    },
  }
  return Widget;
});