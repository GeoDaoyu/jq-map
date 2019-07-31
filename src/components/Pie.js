/**
 * pie
 */
define("components/Pie", [
  "components/Chart/index"
], function (Chart) {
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
			$(this.options.dom).css("height", this.options.height);
			var myChart = echarts.init($(this.options.dom).get(0));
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