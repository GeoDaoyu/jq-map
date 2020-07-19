define([
  "pages/LeftPanel/index",
  "pages/RightPanel/index",
  "pages/BottomPanel/index",
  "components/Box/index",
  "components/Chart/Bar/Bar",
  "components/Chart/Line/Line",
  "components/Chart/Line/WaterQuality",
  "components/Chart/Pie/Doughnut",
  "components/Chart/Pie/PieWithLegend",
  "components/Chart/Pie/Rose",
  "components/Table/index",
  "components/Title/index"
], function (LeftPanel, RightPanel, BottomPanel, Box, Bar, Line, WaterQuality, Doughnut, PieWithLegend, Rose, Table, Title) {
  var Widget = function (options) {
    this.leftPanel = new LeftPanel();
    this.rightPanel = new RightPanel();
    this.bottomPanel = new BottomPanel();
  };

  Widget.prototype = {
    render: function (menuIndex) {
      this.empty();
      this[`_menu${menuIndex}`]();
    },
    empty: function() {
      [0, 1, 2, 3, 4, 5].forEach((v) => {
        $(`#L-${v}`).html("");
        $(`#R-${v}`).html("");
        let chart = $(`#L-${v}`).get(0);
        echarts.getInstanceByDom(chart) && echarts.dispose(chart);
        chart = $(`#R-${v}`).get(0);
        echarts.getInstanceByDom(chart) && echarts.dispose(chart);
      })
    },
    show: function () {
      this.leftPanel.show();
      this.rightPanel.show();
      // this.bottomPanel.show();
    },
    _menu0: function () {
      new Title({
        dom: "#L-0",
        text: "沱江流域综合数据",
        subtext: "2019 来源百度",
      });
      new Box({
        dom: "#L-1",
        box: [
          {
            title: "流域总长",
            num: "5664",
            unit: "km",
          },
          {
            title: "流域面积",
            num: "79.5",
            unit: "km<sup>2</sup>",
          },
          {
            title: "水资源总量",
            num: "735",
            unit: "亿m<sup>3</sup>",
          },
          {
            title: "GDP总额",
            num: "7.2",
            unit: "万亿元",
          },
          {
            title: "人口总量",
            num: "1.14",
            unit: "亿",
          },
          {
            title: "水质状况",
            num: "54%",
            unit: "1-2类",
          },
        ],
      });
      new Title({
        dom: "#L-2",
        text: "沱江流域水质分布",
        subtext: "2017年统计数据",
      });
      new Rose({
        dom: "#L-3",
        height: "210px",
      });
      new Title({
        dom: "#L-4",
        text: "水功能区达标情况",
        subtext: "2017年沱江流域重要水功能区",
      });
      new Table({
        dom: "#L-5",
        thead: ["分类", "评价个数", "达标个数"],
        data: [
          ["保护区", "34", "26"],
          ["保留区", "15", "12"],
          ["缓冲区", "60", "25"],
          ["饮用水源区", "35", "23"],
          ["工业用水区", "32", "19"],
          ["农业用水区", "65", "38"],
          ["渔业用水区", "7", "5"],
          ["景观娱乐用水区", "10", "4"],
          ["过渡区", "34", "16"],
        ],
      });

      new Title({
        dom: "#R-0",
        text: "贫困县分布",
        subtext: "沱江流域附近",
      });
      new PieWithLegend({
        dom: "#R-1",
        height: "280px",
      });
      new Title({
        dom: "#R-2",
        text: "沱江流域行政区域",
        subtext: "行政分区面积",
      });
      new Bar({
        dom: "#R-3",
        height: "280px",
      });
      new Title({
        dom: "#R-4",
        text: "沱江流域经济分析",
        subtext: "GDP生产",
      });
      new Line({
        dom: "#R-5",
        height: "200px",
      });
    },
    _menu1: function () {
      new Title({
        dom: "#L-0",
        text: "重大专项简介",
        subtext: "2019 来源百度",
      });

      new Title({
        dom: "#R-0",
        text: "X1",
        subtext: "2019 来源百度",
      });
    },
    _menu2: function () {
      new Title({
        dom: "#L-0",
        text: "生态环境基础数据",
        subtext: "2019 来源百度",
      });
      new Doughnut({
        dom: "#L-3",
        height: "210px",
      });

      new Title({
        dom: "#R-0",
        text: "X2",
        subtext: "2019 来源百度",
      });
    },
    _menu3: function () {
      new Title({
        dom: "#L-0",
        text: "基础检测数据",
        subtext: "2019 来源百度",
      });

      new Title({
        dom: "#R-0",
        text: "X3",
        subtext: "2019 来源百度",
      });
      new WaterQuality({
        dom: "#R-1",
        height: "200px",
        search: "day"
      });
      new WaterQuality({
        dom: "#R-2",
        height: "200px",
        search: "week"
      });
      new WaterQuality({
        dom: "#R-3",
        height: "200px",
        search: "month"
      });
      new WaterQuality({
        dom: "#R-4",
        height: "200px",
        search: "year"
      });
    },
    _menu4: function () {
      new Title({
        dom: "#L-0",
        text: "人工智能评价决策预警",
        subtext: "2019 来源百度",
      });

      new Title({
        dom: "#R-0",
        text: "X4",
        subtext: "2019 来源百度",
      });
    },
    _menu5: function () {
      new Title({
        dom: "#L-0",
        text: "生态经济精细化评价",
        subtext: "2019 来源百度",
      });

      new Title({
        dom: "#R-0",
        text: "X5",
        subtext: "2019 来源百度",
      });
    },
  };
  return Widget;
});
