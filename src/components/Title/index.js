define('components/Title/index', [
  "template",
  "text!components/Title/index.art",
  // "css!components/Title/index"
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
        text: this.options.text,
        subtext: this.options.subtext
      }
      var render = template.compile(Tpl);
      var html = render(data);
      $(this.options.dom).append(html);
    },
  }
  return Widget;
});