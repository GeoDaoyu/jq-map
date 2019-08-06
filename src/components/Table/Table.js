define('components/Table/Table', [
  "template",
  "text!./Table.art",
  // "css!./Table"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
      this._bindEvent();
    },
    _render: function () {
      var data = {
        thead: this.options.thead,
        data: this.options.data
      }
      var render = template.compile(Tpl);
      var html = render(data);
      $(this.options.dom).append(html);
    },
    _bindEvent: function () {
      $.mCustomScrollbar.defaults.theme = "light-thin";
			$('.pre-scrollable').mCustomScrollbar({
				scrollbarPosition: 'outside',
				autoHideScrollbar: true
      });
      $('.mCSB_draggerContainer').css('margin-left', '5px');
    }
  }
  return Widget;
});