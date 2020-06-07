/**
 * pie-doughnut
 */
define(["utils/Chart"], function (Chart) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
    },
    _render: function () {
      const option = this._setOption();
      new Chart({
        dom: this.options.dom,
        height: this.options.height,
        option: option
      });
    },
    _setOption: function () {
      // 图例
      var legendImg = 'path://M15,9 L14.8237272,8.99490731 C13.24892,8.90366088 12,7.59768088 12,6 C12,4.40231912 13.24892,3.09633912 14.8237272,3.00509269 L15,3 L21,3 C22.6568542,3 24,4.34314575 24,6 C24,7.59768088 22.75108,8.90366088 21.1762728,8.99490731 L21,9 L15,9 Z';
      // 水质量等级色卡
      var colorLevelList = ['#0096E4', '#22B082', '#C6C600', '#DA8E1E', '#B9302D'];
      var data = [
        { value: 65.69, name: "Ⅰ~Ⅱ类水" },
        { value: 20.41, name: "Ⅲ类水" },
        { value: 9.95, name: "Ⅳ类水" },
        { value: 1.72, name: "Ⅴ类水" },
        { value: 2.23, name: "劣Ⅴ类水" }
      ];
      var option = {
        color: colorLevelList,
        //提示框
        tooltip: {
          trigger: "item"
        },
        // 图例
        legend: {
          orient: "vertical",
          top: "center",
          // right: "80",
          icon: legendImg,
          // itemGap: 22,
          formatter: function (name) {
            var total = 0;
            var target;
            for (var i = 0, l = data.length; i < l; i++) {
              total += data[i].value;
              if (data[i].name == name) {
                target = data[i].value;
              }
            }
            var arr = [
              "{nameText|" + name + "}",
              "{numText|" + ((target / total) * 100).toFixed(2) + "%}"
            ];
            return arr.join("");
          },
          textStyle: {
            rich: {
              nameText: {
                align: "left",
                // lineHeight: 20,
                // width: 140
              },
              numText: {
                align: "right",
                // lineHeight: 20,
                // width: 70
              }
            }
          }
        },
        // 数据
        series: [
          {
            type: "pie",
            // center: ["24%", "50%"],
            radius: ["30%", "60%"],
            label: {
              show: false
            },
            data: data,
            z: 2
          },
          {
            type: "pie",
            // center: ["24%", "25%"],
            radius: ["30%", "60%"],
            label: {
              show: true,
              position: "center", //标签的位置。默认outside，可选inside，center
              color: "#fff",
              fontSize: 32,
              formatter: "100%" //{a}：系列名。{b}：数据名。{c}：数据值。{d}：百分比。
            },
            itemStyle: {
              color: "rgba(255,255,255,0)"
            },
            data: [
              {
                value: 100,
                name: ""
              }
            ], //数据为总量
            z: 1
          }
        ]
      };

      return option;
    }
  };
  return Widget;
});
