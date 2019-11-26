/**
 * bar
 */
define("components/Chart/Bar/Bar", ["utils/Chart"], function(Chart) {
  var Widget = function(options) {
    this.options = $.extend({}, options);
    this._init();
  };

  Widget.prototype = {
    _init: function() {
      this._render();
    },
    _render: function() {
      var option = this._setOption();
      new Chart({
        dom: this.options.dom,
        height: this.options.height,
        option: option
      });
    },
    _setOption: function() {
      var option = {
        grid: {
          //整个坐标图
          top: 10,
          left: 0,
          right: 0,
          bottom: 0,
          containLabel: true
        },
        tooltip: {
          trigger: 'item',
          formatter: "{b}: {c}"
        },
        color: ['#07A6FF'],
        xAxis: [{
          type: 'category',
          data: ["青海", "四川", "甘肃", "宁夏", "内蒙", "陕西", "山西", "河南", "山东"],
          splitLine: {
            show: 0, //分割线
          },
          axisLine: {
            show: 0, //轴线样式
            lineStyle: {
              color: '#1E4499',
            },
          },
          axisTick: {
            show: 0, //轴分隔线
            lineStyle: {
              color: '#1E4499',
            },
          },
          axisLabel: {
            show: 1, //轴标签
            textStyle: {
              color: '#ccc',
            },
          },
        }],
        yAxis: {
          axisLine: {
            show: 1, //轴线样式
            lineStyle: {
              color: '#1E4499',
            },
          },
          axisTick: {
            show: 0, //轴分隔线
            lineStyle: {
              color: '#1E4499',
            },
          },
          splitLine: {
            show: 1, //轴分割线
            lineStyle: {
              type: 'dashed',
              color: '#1E4499',
            },
          },
          axisLabel: {
            show: true, //轴标签
            interval: 0,
            textStyle: {
              color: '#ccc',
            },
          },
        },
        series: [{
          data: [15.22, 1.70, 14.32, 5.14, 15.10, 13.33, 9.71, 3.62, 1.36],
          type: 'bar',
          barWidth: 13,
          itemStyle: {
            normal: {
              label: {
                show: true,
                position: 'top',
                formatter: '{c}'
              }
            }

          }
        }]
      };
      return option;
    }
  };
  return Widget;
});
