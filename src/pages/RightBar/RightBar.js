define('pages/RightBar/RightBar', [
	"template",
	"text!./RightBar.art",
	"components/Chart/Pie/PieWithLegend",
	"components/Title/Title",
	"components/Chart/Bar/Bar",
	"components/Chart/Line/Line",
	// "css!./RightBar"
], function (template, Tpl, PieWithLegend, Title, Bar, Line) {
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
				text: '贫困县分布',
				subtext: '黄河流域附近'
			});
			new PieWithLegend({
				dom: '#R-1',
				height: '280px'
			});
			new Title({
				dom: '#R-2',
				text: '黄河流域行政区域',
				subtext: '行政分区面积'
			});
			new Bar({
				dom: '#R-3',
				height: '280px'
			});
			new Title({
				dom: '#R-4',
				text: '黄河流域经济分析',
				subtext: 'GDP生产'
			});
			new Line({
				dom: '#R-5',
				height: '200px'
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