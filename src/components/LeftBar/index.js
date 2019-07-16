define('components/LeftBar/index', [
  "template",
  "text!components/LeftBar/index.art",
  "css!components/LeftBar/index"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
    },
    _render: function () {
      var data = {
        items: basemapArr
      };
      var render = template.compile(Tpl);
      var html = render(data);
      $("#root").append(html);
    },
  }
  return Widget;
});