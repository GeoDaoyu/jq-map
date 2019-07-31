/**
 * echarts
 */
define('utils/Chart', [], function () {
	var Widget = function (options) {
		this.options = $.extend({}, options);
		this._init();
	};

	Widget.prototype = {
		_init: function () {
			this._render();
		},
		_render: function () {
			$(this.options.dom).css("height", this.options.height);
			var myChart = echarts.init($(this.options.dom).get(0));
			myChart.setOption(this.options.option);
		}
	}
	return Widget;
});