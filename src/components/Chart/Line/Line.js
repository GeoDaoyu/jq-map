/**
 * line
 */
define("components/Chart/Line/Line", ["utils/Chart"], function(Chart) {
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
          bottom: 10,
          containLabel: true
        },
        tooltip: {
          trigger: "axis"
        },
        xAxis: {
          type: "category",
          data: [
            "青海",
            "四川",
            "甘肃",
            "宁夏",
            "内蒙",
            "陕西",
            "山西",
            "河南",
            "山东"
          ],
          axisPointer: {
            type: "shadow"
          },
          splitLine: {
            show: 0 //分割线
          },
          axisLine: {
            show: 0, //轴线样式
            lineStyle: {
              color: "#1E4499"
            }
          },
          axisTick: {
            show: 0, //轴分隔线
            lineStyle: {
              color: "#1E4499"
            }
          },
          axisLabel: {
            show: 1, //轴标签
            textStyle: {
              color: "#ccc"
            }
          }
        },
        yAxis: {
          type: "value",
          name: "生产总值",
          nameTextStyle: {
            color: "#fff"
          },
          // interval: 100,
          axisLabel: {
            formatter: "{value}"
          },
          axisLine: {
            show: 1, //轴线样式
            lineStyle: {
              color: "#1E4499"
            }
          },
          axisTick: {
            show: 0, //轴分隔线
            lineStyle: {
              color: "#1E4499"
            }
          },
          splitLine: {
            show: 1, //轴分割线
            lineStyle: {
              type: "dashed",
              color: "#1E4499"
            }
          },
          axisLabel: {
            show: true, //轴标签
            interval: 0,
            textStyle: {
              color: "#ccc",
              fontSize: 16
            }
          }
        },
        series: [
          {
            data: [28, 40, 82, 37, 17, 24, 18, 40, 74],
            type: "line",
            itemStyle: {
              normal: {
                color: "#F5A83B"
              }
            }
          }
        ]
      };
      return option;
    }
  };
  return Widget;
});
