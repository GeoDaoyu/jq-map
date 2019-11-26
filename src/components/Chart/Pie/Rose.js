/**
 * pie-rose
 */
define("components/Chart/Pie/Rose", ["utils/Chart"], function(Chart) {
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
        tooltip: {
          trigger: "item",
          formatter: "{a} <br/>{b} : {c} ({d}%)"
        },
        calculable: true,
        series: {
          name: "污染企业数",
          type: "pie",
          radius: [30, 50],
          center: ["50%", "50%"],
          roseType: "area",
          label: {
            normal: {
              formatter: "{b}"
            }
          },
          data: [
            {
              value: 79.8,
              name: "江苏省 79.80%"
            },
            {
              value: 76.0,
              name: "浙江省 76.00%",
              itemStyle: {
                normal: {
                  color: "#e4ce0e"
                }
              }
            },
            {
              value: 84.4,
              name: "重庆市 84.40%"
            },
            {
              value: 65.22,
              name: "上海市 65.22%"
            },
            {
              value: 96.0,
              name: "江西省 96.00%",
              itemStyle: {
                normal: {
                  color: "#e26a4e"
                }
              }
            },
            {
              value: 81.1,
              name: "湖北省 81.10%"
            },
            {
              value: 89.7,
              name: "湖南省 89.70%"
            },
            {
              value: 98.1,
              name: "贵州省 98.10%"
            },
            {
              value: 89.8,
              name: "云南省 89.80%",
              itemStyle: {
                normal: {
                  color: "#f19149"
                }
              }
            },
            {
              value: 91.2,
              name: "四川省 91.20%"
            },
            {
              value: 73.0,
              name: "安徽省 73.00%"
            }
          ]
        }
      };

      return option;
    }
  };
  return Widget;
});
