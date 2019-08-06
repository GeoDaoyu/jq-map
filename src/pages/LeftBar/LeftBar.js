define("pages/LeftBar/LeftBar", [
	"template",
	"text!./LeftBar.art",
	"components/Pie",
	"components/Title/Title",
	"components/Table/Table",
	// "css!./LeftBar"
], function (template, Tpl, Pie, Title, Table) {
	var Widget = function (options) {
		this.options = $.extend({}, options);
		this.dom = '#leftContent';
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
			new Title({
				dom: '#L-0',
				text: '我是左侧0',
				subtext: 'i am L-0'
			});
			new Pie({
				dom: '#L-1',
				height: '320px'
			});
			new Table({
				dom: "#L-2",
        thead: ["分类", "评价个数", "达标个数"],
        data: [
          ["保护区", "137", "113"],
          ["保留区", "346", "318"],
          ["缓冲区", "87", "79"],
          ["饮用水源区", "211", "190"],
          ["工业用水区", "194", "182"],
          ["农业用水区", "24", "21"],
          ["渔业用水区", "10", "9"],
          ["景观娱乐用水区", "44", "35"],
					["过渡区", "78", "68"],
					["保护区", "137", "113"],
          ["保留区", "346", "318"],
          ["缓冲区", "87", "79"],
          ["饮用水源区", "211", "190"],
          ["工业用水区", "194", "182"],
          ["农业用水区", "24", "21"],
          ["渔业用水区", "10", "9"],
          ["景观娱乐用水区", "44", "35"],
					["过渡区", "78", "68"],
					["保护区", "137", "113"],
          ["保留区", "346", "318"],
          ["缓冲区", "87", "79"],
          ["饮用水源区", "211", "190"],
          ["工业用水区", "194", "182"],
          ["农业用水区", "24", "21"],
          ["渔业用水区", "10", "9"],
          ["景观娱乐用水区", "44", "35"],
          ["过渡区", "78", "68"],
        ]
      });
		},

		_bindEvent: function () {
			var that = this;
			$('#leftClickSpan').click(function () {
				var leftwidth = $('#leftBar').width();
				if (that.isOpen) {
					$('.left').css('left', 10 - leftwidth)
					$('#BottomBar').css('left', '10px');
				} else {
					$('.left').css('left', '0px')
					$('#BottomBar').css('left', leftwidth);
				}
				$(window).trigger('resize');
				that.isOpen = !that.isOpen;
			});
		},

		showBar: function () {
			$('.sideBar.left').removeClass('opacity0').removeClass('fadeOutLeft').addClass('animated fadeInLeft');
		},
	}
	return Widget;
});