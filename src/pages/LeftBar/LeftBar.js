define("pages/LeftBar/LeftBar", [
  "template",
  "text!./LeftBar.art",
  "components/Pie",
  "components/Title/Title",
  "components/Table/Table",
  "components/Box/Box",
  "components/Chart/Pie/Rose",
  // "css!./LeftBar"
], function(template, Tpl, Pie, Title, Table, Box, Rose) {
  var Widget = function(options) {
    this.options = $.extend({}, options);
    this.dom = "#leftContent";
    this.isOpen = true;
    this._init();
  };

  Widget.prototype = {
    _init: function() {
      this._render();
      this.showBar();
      this._bindEvent();
    },

    _render: function() {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
      this._setContent();
    },

    _setContent: function() {
      new Title({
        dom: "#L-0",
        text: "黄河流域综合数据",
        subtext: "2019 来源百度"
      });
      new Box({
        dom: "#L-1",
        box: [
          {
            title: "流域总长",
            num: "5664",
            unit: "km"
          },
          {
            title: "流域面积",
            num: "79.5",
            unit: "km<sup>2</sup>"
          },
          {
            title: "水资源总量",
            num: "735",
            unit: "亿m<sup>3</sup>"
          },
          {
            title: "GDP总额",
            num: "7.2",
            unit: "万亿元"
          },
          {
            title: "人口总量",
            num: "1.14",
            unit: "亿"
          },
          {
            title: "水质状况",
            num: "54%",
            unit: "1-2类"
          }
        ]
      });	
      new Title({
        dom: "#L-2",
        text: "黄河流域水质分布",
        subtext: "2017年统计数据"
      });
      new Rose({
        dom: "#L-3",
        height: "210px"
      });
      new Title({
        dom: "#L-4",
        text: "水功能区达标情况",
        subtext: "2017年黄河流域重要水功能区"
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
        ]
      });
    },

    _bindEvent: function() {
      var that = this;
      $("#leftClickSpan").click(function() {
        var leftwidth = $("#leftBar").width();
        if (that.isOpen) {
          $(".left").css("left", 10 - leftwidth);
          $("#BottomBar").css("left", "10px");
        } else {
          $(".left").css("left", "0px");
          $("#BottomBar").css("left", leftwidth);
        }
        $(window).trigger("resize");
        that.isOpen = !that.isOpen;
      });
    },

    showBar: function() {
      $(".sideBar.left")
        .removeClass("opacity0")
        .removeClass("fadeOutLeft")
        .addClass("animated fadeInLeft");
    }
  };
  return Widget;
});
