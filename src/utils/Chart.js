/**
 * echarts
 * @description 图表基类
 * @param {Object} options 参数对象
 * @param {String} options.dom 图表的dom节点
 * @param {Object} options.option 图表的配置
 * @param {String} options.height 图表的高度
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