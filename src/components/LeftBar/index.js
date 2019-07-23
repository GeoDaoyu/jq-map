define("components/LeftBar/index", [
	"template",
	"text!components/LeftBar/index.art",
	"components/Gauge/index",
	"components/Title/index",
	// "css!components/LeftBar/index"
], function (template, Tpl, Gauge, Title) {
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
				dom: '#L-0'
			});
			new Gauge({
				dom: 'L-1',
				height: '320px'
			});
			// new Gauge({dom: '#L-2'});
			// new Gauge({dom: '#L-3'});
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