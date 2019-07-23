/**
 * echarts
 * 仪表盘
 */
define('components/Chart/index', [], function () {
	var Widget = function (options) {
		this.options = $.extend({}, options);
		this._init();
	};

	Widget.prototype = {
		_init: function () {
			this._render();
		},
		_render: function () {
			var option = this._setOption();
			$("#" + this.options.dom).css("height", this.options.height);
			var myChart = echarts.init(document.getElementById(this.options.dom));
			myChart.setOption(option);
		},
		_setOption: function () {
			var option = {
				backgroundColor: '#1b1b1b',
				series: []
			};
			return option;
		}
	}
	return Widget;
});