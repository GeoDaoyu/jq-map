/**
 * line
 */
define(["utils/Chart", "utils/Ajax", "moment/moment"], function (
  Chart,
  Ajax,
  moment
) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this._init();
  };

  Widget.prototype = {
    _init: async function () {
      const response = await this._fetchData(this.options.search);
      this._render(response);
    },
    /**
     *
     * @param {string} type day/week/month/year
     */
    _fetchData: function (search) {
      const url = `http://water.knotflat.top/water_quality`;
      const data = {
        search,
      };
      return Ajax.fetchData(url, data);
    },

    _render: function (data) {
      var option = this._setOption(data);
      new Chart({
        dom: this.options.dom,
        height: this.options.height,
        option: option,
      });
    },
    _setOption: function (data) {
      const cod = [];
      const tp = [];
      const tn = [];
      const time = [];
      data.reverse().forEach((v) => {
        cod.push(v.cod);
        tp.push(v.tp);
        tn.push(v.tn);
        time.push(v.gather_time);
      });
      var option = {
        grid: {
          top: 10,
          left: 0,
          right: 0,
          bottom: 10,
          containLabel: true,
        },
        tooltip: {
          trigger: "axis",
        },
        xAxis: {
          type: "category",
          data: time,
          axisPointer: {
            type: "shadow",
          },
          splitLine: {
            show: 0, //分割线
          },
          axisLine: {
            show: 0, //轴线样式
            lineStyle: {
              color: "#1E4499",
            },
          },
          axisTick: {
            show: 0, //轴分隔线
            lineStyle: {
              color: "#1E4499",
            },
          },
          axisLabel: {
            show: 1, //轴标签
            textStyle: {
              color: "#ccc",
            },
            // formatter: function (value, index) {
            //   return moment(value).format("HH:mm");
            // },
          },
        },
        yAxis: {
          type: "value",
          name: "含量（单位）",
          nameTextStyle: {
            color: "#fff",
          },
          // interval: 100,
          axisLabel: {
            formatter: "{value}",
          },
          axisLine: {
            show: 1, //轴线样式
            lineStyle: {
              color: "#1E4499",
            },
          },
          axisTick: {
            show: 0, //轴分隔线
            lineStyle: {
              color: "#1E4499",
            },
          },
          splitLine: {
            show: 1, //轴分割线
            lineStyle: {
              type: "dashed",
              color: "#1E4499",
            },
          },
          axisLabel: {
            show: true, //轴标签
            interval: 0,
            textStyle: {
              color: "#ccc",
              fontSize: 16,
            },
          },
        },
        series: [
          {
            name: "COD",
            data: cod,
            type: "line",
            itemStyle: {
              normal: {
                color: "#F5A83B",
              },
            },
          },
          {
            name: "总磷",
            data: tp,
            type: "line",
            itemStyle: {
              normal: {
                color: "#00b4ff",
              },
            },
          },
          {
            name: "总氮",
            data: tn,
            type: "line",
            itemStyle: {
              normal: {
                color: "#CD853F",
              },
            },
          },
        ],
      };
      return option;
    },
  };
  return Widget;
});
