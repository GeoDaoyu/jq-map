define('modules/basemapGallery/BasemapGallery', [
  "template",
  "text!modules/basemapGallery/BasemapGalleryTpl.art",
  "css!modules/basemapGallery/BasemapGallery"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({

    },options);
    this.pngSize = {
      width: 86,
      height: 60
    }
    this.basemap = window.Config.basemap;
    this.basemapLen = this.basemap.length;
    this.init();
    this.map = window.Plat.mapView.map;
  };

  Widget.prototype = {
    init: function () {
      this.generateHtml(this.basemap);
      this.bindStyle();
      this.bindEvent();
    },
    generateHtml: function (basemapArr) {
      const data = {
        items: basemapArr
      };
      const render = template.compile(Tpl);
      const html = render(data);
      $("body").append(html);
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
      const showLayer = this.basemap.find(function (value) {
        return type === value.title;
      }).baseLayers;
      const showLayerIds = showLayer.map(function (value) {
        return value.id;
      });
      this.map.basemap.baseLayers.forEach((value, index) => {
        value.visible = showLayerIds.includes(value.id);
      });
    }
  }
  return Widget;
});