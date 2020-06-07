define([
  "template",
  "text!./index.art",
  // "css!./LeftBar"
], function(template, Tpl) {
  var Widget = function(options) {
    this.options = $.extend({}, options);
    this.dom = "#leftContent";
    this.isOpen = true;
    this._init();
  };

  Widget.prototype = {
    _init: function() {
      this._render();
      this._bindEvent();
    },

    _render: function() {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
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

    show: function() {
      $(".sideBar.left")
        .removeClass("opacity0")
        .removeClass("fadeOutLeft")
        .addClass("animated fadeInLeft");
    }
  };
  return Widget;
});
