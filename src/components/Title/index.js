define([
  "template",
  "text!./index.art",
  "css!./index"
], function (template, Tpl) {
  const Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
    },
    _render: function () {
      const data = {
        text: this.options.text,
        subtext: this.options.subtext
      }
      const render = template.compile(Tpl);
      const html = render(data);
      $(this.options.dom).append(html);
    },
  }
  return Widget;
});