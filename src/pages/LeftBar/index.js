define("pages/LeftBar/index", [
	"template",
	"text!pages/LeftBar/index.art",
	"components/Chart/index",
	"components/Title/index",
	// "css!pages/LeftBar/index"
], function (template, Tpl, Chart, Title) {
	var Widget = function (options) {
		this.options = $.extend({}, options);
		this.dom = '#leftContent';
		this.isOpen = true;
		this._init();
	};

	Widget.prototype = {
		_init: function () {
			this._render();
			this.showBar();
			this._bindEvent();
		},

		_render: function () {
			var render = template.compile(Tpl);
			var html = render();
			$("#root").append(html);
			this._setContent();
		},

		_setContent: function () {
			new Title({
				dom: '#L-0',
				text: '我是左侧0',
				subtext: 'i am L-0'
			});
			new Chart({
				dom: 'L-1',
				height: '320px'
			});
		},

		_bindEvent: function () {
			var that = this;
			$('#leftClickSpan').click(function () {
				var leftwidth = $('#leftBar').width();
				if (that.isOpen) {
					$('.left').css('left', 10 - leftwidth)
					$('#BottomBar').css('left', '10px');
				} else {
					$('.left').css('left', '0px')
					$('#BottomBar').css('left', leftwidth);
				}
				$(window).trigger('resize');
				that.isOpen = !that.isOpen;
			});
		},

		showBar: function () {
			$('.sideBar.left').removeClass('opacity0').removeClass('fadeOutLeft').addClass('animated fadeInLeft');
		},
	}
	return Widget;
});