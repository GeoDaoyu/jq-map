define([
  "template",
  "text!./index.art",
  // "css!./BottomBar"
], function (template, Tpl, Table) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this.dom = "#bottomContent";
    this.isOpen = true;
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
      this._bindEvent();
    },
    _render: function () {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
    },
    _bindEvent: function () {
      var that = this;
      $("#bottomClickSpan").click(function () {
        var bottomheight = $("#BottomBar").height();
        if (that.isOpen) {
          $("#BottomBar").css("bottom", 15 - bottomheight);
        } else {
          $("#BottomBar").css("bottom", 0);
        }
        $(window).trigger("resize");
        that.isOpen = !that.isOpen;
      });
    },
    show: function () {
      $(".bottomBar")
        .removeClass("opacity0")
        .removeClass("fadeOutDown")
        .addClass("animated fadeInUp");
    },
  };
  return Widget;
});
