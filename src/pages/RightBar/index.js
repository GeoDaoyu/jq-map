define('pages/RightBar/index', [
	"template",
	"text!pages/RightBar/index.art",
	"components/Chart/index",
	"components/Title/index",
	// "css!components/RightBar/index"
], function (template, Tpl, Chart, Title) {
	var Widget = function (options) {
		this.options = $.extend({}, options);
		this.dom = '#rightContent';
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
				dom: '#R-0',
				text: '我是右侧0',
				subtext: 'i am R-0'
			});
			new Chart({
				dom: 'R-1',
				height: '320px'
			});
			new Title({
				dom: '#R-2',
				text: '我是右侧1',
				subtext: 'i am R-1'
			});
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
		showBar: function () {
			$('.sideBar.right').removeClass('opacity0').removeClass('fadeOutRight').addClass('animated fadeInRight');
		},
	}
	return Widget;
});