/**
 * 底图切换模块
 * 参考自百度地图
 */
define('pages/BasemapGallery/index', [
  "template",
  "text!pages/BasemapGallery/index.art",
  "css!pages/BasemapGallery/index"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({

    },options);
    this.pngSize = {
      width: 86,
      height: 60
    }
    this.basemap = window.Plat.basemap;
    this.basemapLen = this.basemap.length;
    this.map = window.Plat.mapView.map;
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render(this.basemap);
      this.bindStyle();
      this.bindEvent();
    },
    _render: function (basemapArr) {
      var data = {
        items: basemapArr
      };
      var render = template.compile(Tpl);
      var html = render(data);
      $("#root").append(html);
    },
    bindStyle: function () {
      $(".basemapCard").first().addClass("active");
      $(".basemapCard").last().css("border-left", "1px solid rgba(153, 153, 153, .6)");
    },
    bindEvent: function () {
      var that = this;
      $("#basemap-wrapper").on("mouseenter mouseleave", function (event) {
        $("#basemap-wrapper").toggleClass("expand");
      });
      $("#basemap-wrapper").on("mouseenter ", function (event) {
        $("#basemap").css("width", (that.pngSize.width * that.basemapLen + 10 * (that.basemapLen + 1)) + "px");
        that.collapse(false);
      });
      $("#basemap-wrapper").on("mouseleave", function (event) {
        $("#basemap").css("width", (that.pngSize.width + 5 * (that.basemapLen - 1) + 10 + 4) + "px");
        //                           图片宽     上下图片的相差值            右边距  左边距
        that.collapse(true);
      });
      $("#basemap .basemapCard").on("click", function (event) {
        var type = $(this).attr('data-name');
        $("#basemap .active").removeClass("active");
        $(this).addClass("active");

        that.changeBasemap(type);
      });
    },
    // 折叠动画函数，close为bool值，true时收起，false时展开
    collapse: function (close) {
      var that = this;
      var right = close ? 0 : (10 + that.pngSize.width);
      //             上下图片的相差值  右边距
      var $basemap = $(".basemapCard");
      for (var i = 0; i < that.basemapLen; i++) {
        var $node = $($basemap[i]);
        $node.css("right", (right * (that.basemapLen - 1 - i) + 10) + "px");
      }
    },

    // 业务相关
    /**
     * 底图切换
     * @param {string} type 
     * 实现逻辑
     * 1.根据type在配置文件中寻找type===title的一项,赋值给showLayer
     * 2.根据showLayer，取出图层的id号，存入数组showLayerIds中
     * 3.遍历底图的basemap的id，如果被包含在showLayerIds中，visible改为true，不包含为false
     */
    changeBasemap: function (type) {
      var that = this;
      var showLayer = _.find(this.basemap, function (value) {
        return type === value.title;
      }).baseLayers;
      var showLayerIds = _.map(showLayer, function (value) {
        return value.id;
      });
      _.forEach(that.map.basemap.baseLayers.items, function (value, index) {
        value.visible = _.includes(showLayerIds, value.id);
      });
    }
  }
  return Widget;
});