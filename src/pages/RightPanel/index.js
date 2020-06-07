define([
	"template",
	"text!./index.art",
	// "css!./RightBar"
], function (template, Tpl) {
	var Widget = function (options) {
		this.options = $.extend({}, options);
		this.dom = '#rightContent';
		this.isOpen = true;
		this._init();
	};

	Widget.prototype = {
		_init: function () {
			this._render();
			// this._bindEvent();
		},
		_render: function () {
			var render = template.compile(Tpl);
			var html = render();
			$("#root").append(html);
		},
		_bindEvent: function () {
			var that = this;
			$('#rightClickSpan').click(function () {
				var rightwidth = $('#RightBar').width()
				if (that.isOpen) {
					$('.right').css('right', 10 - rightwidth)
					$('#BottomBar').css('right', '10px');
				} else {
					$('.right').css('right', '0px')
					$('#BottomBar').css('right', rightwidth);
				}
				$(window).trigger('resize');
				that.isOpen = !that.isOpen;
			});
		},
		show: function () {
			$('.sideBar.right').removeClass('opacity0').removeClass('fadeOutRight').addClass('animated fadeInRight');
		},
	}
	return Widget;
});