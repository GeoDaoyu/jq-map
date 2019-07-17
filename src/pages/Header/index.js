define('pages/Header/index', [
  "template",
  "text!pages/Header/index.art",
  "css!pages/Header/index"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
    },
    _render: function () {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
    },
  }
  return Widget;
});