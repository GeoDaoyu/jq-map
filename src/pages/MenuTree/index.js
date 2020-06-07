define([
  "./config",
  "template",
  "text!./index.art",
  "./LayerControl",
  "./PageControl",
  "css!./index"
], function(config, template, Tpl, LayerControl, PageControl) {
  const Widget = function(options) {
    this.options = $.extend({}, options);
    this.layerControl = new LayerControl();
    this.pageControl = new PageControl();
    this._init();
  };

  Widget.prototype = {
    _init: function() {
      this._render();
      this._bindEvent();
      $(".menu-hd").get(0).click();
    },

    _render: function() {
      const data = {
        menus: config
      };
      const render = template.compile(Tpl);
      const html = render(data);
      $("#root").append(html);
    },

    _bindEvent: function() {
      const that = this;
      $(".main-menu .menu-hd").on("click", function() {
        const index = $(this).attr("data-index");
        // 展开时才重新渲染两侧面板
        if (
          !$(this)
            .parent()
            .hasClass("is-active")
        ) {
          that.pageControl.render(index);
          that.pageControl.show();
        }

        $(this)
          .parent()
          .addClass("is-active")
          .siblings()
          .removeClass("is-active");
      });
      $(".main-menu .switch").on("tap click", function(e) {
        e.stopPropagation();
        $(this).toggleClass("is-active");
        const id = $(this).attr("data-id");
        if ($(this).hasClass("is-active")) {
          console.log(id);
          console.log(true);
        } else {
          console.log(id);
          console.log(false);
        }
      });
    },
  };
  return Widget;
});
