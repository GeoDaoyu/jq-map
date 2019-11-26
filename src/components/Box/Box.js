define('components/Box/Box', [
  "template",
  "text!./Box.art",
  "css!./Box"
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
        boxes: this.options.box
      };
      var render = template.compile(Tpl);
      var html = render(data);
      $(this.options.dom).append(html);
    },
  }
  return Widget;
});