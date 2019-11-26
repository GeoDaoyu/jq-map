/**
 * pie with legend
 * 图例的并排，通过itemGap、height等来控制
 */
define("components/Chart/Pie/PieWithLegend", ["utils/Chart"], function(Chart) {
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
          formatter: "{b}: <br/>{c} ({d}%)"
        },
        legend: {
          orient: "vertical",
          y: "60%",
          textStyle: {
            color: "#fff"
          },
          height: "80px",
          data: [
            "青海",
            "陕西",
            "四川",
            "河南",
            "宁夏",
            "甘肃",
            "内蒙",
            "山西",
            "山东"
          ]
        },
        series: {
          type: "pie",
          center: ["50%", "30%"],
          radius: [0, 40],
          label: {
            normal: {
              show: true,
              formatter: "{b}"
            }
          },
          data: [
            {
              value: 15,
              name: "青海"
            },
            {
              value: 29,
              name: "陕西"
            },
            {
              value: 29,
              name: "四川"
            },
            {
              value: 14,
              name: "河南"
            },
            {
              value: 8,
              name: "宁夏"
            },
            {
              value: 39,
              name: "甘肃"
            },
            {
              value: 31,
              name: "内蒙",
              selected: true
            },
            {
              value: 16,
              name: "山西"
            },
            {
              value: 0,
              name: "山东"
            }
          ]
        }
      };
      return option;
    }
  };
  return Widget;
});
