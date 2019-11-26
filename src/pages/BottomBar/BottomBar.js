define('pages/BottomBar/BottomBar', [
  "template",
	"text!./BottomBar.art",
	"components/Table/Table"
  // "css!./BottomBar"
], function (template, Tpl, Table) {
  var Widget = function (options) {
		this.options = $.extend({},options);
		this.dom = '#bottomContent';
		this.isOpen = true;
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
      this.showBar();
			this._bindEvent();
    },
    _render: function () {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
			this._setContent();
		},
		_setContent: function () {
			// new Table({
			// 	dom: "#B-0",
      //   thead: ["分类", "评价个数", "达标个数", "达标率"],
      //   data: [
      //     ["保护区", "137", "113", "82.50%"],
      //     ["保留区", "346", "318", "91.90%"],
      //     ["缓冲区", "87", "79", "90.80%"],
      //     ["饮用水源区", "211", "190", "90.10%"],
      //     ["工业用水区", "194", "182", "93.80%"],
      //     ["农业用水区", "24", "21", "87.50%"],
      //     ["渔业用水区", "10", "9", "90.00%"],
      //     ["景观娱乐用水区", "44", "35", "79.60%"],
      //     ["过渡区", "78", "68", "87.20%"],
      //   ]
      // });
		},
		_bindEvent: function () {
			var that = this;
			$('#bottomClickSpan').click(function () {
				var bottomheight = $('#BottomBar').height()
				if (that.isOpen) {
					$('#BottomBar').css('bottom', 15 - bottomheight);
				} else {
					$('#BottomBar').css('bottom', 0);
				}
				$(window).trigger('resize');
				that.isOpen = !that.isOpen;
			});
		},
    showBar: function () {
			$('.bottomBar').removeClass('opacity0').removeClass('fadeOutDown').addClass('animated fadeInUp');
		},
  }
  return Widget;
});