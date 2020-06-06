define([
  "template",
  "text!./index.art",
  "components/Title/index",
  "components/Table/index",
  "components/Box/index",
  "components/Chart/Pie/Rose",
  // "css!./LeftBar"
], function(template, Tpl, Title, Table, Box, Rose) {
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
      this._setContent();
    },

    _setContent: function(func) {
      func();
			this.showBar();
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
