define('pages/Header/Header', [
  "template",
  "text!./Header.art",
  "css!./Header"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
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
      this._showClock();
    },
    _showClock: function() {
			setInterval(function() {
				var now = new Date();
				var year = now.getFullYear();
				var month = now.getMonth() + 1;
				var date = now.getDate();
				var day = now.getDay();
				var hour = now.getHours();
				var minute = now.getMinutes();
				var second = now.getSeconds();
				var newMonth = (month < 10) ? "0" + month : month;
				var newDate = (date < 10) ? "0" + date : date;
				var newHour = (hour < 10) ? "0" + hour : hour;
				var newMinute = (minute < 10) ? "0" + minute : minute;
				var newSecond = (second < 10) ? "0" + second : second;
				var weekDay = ["星期天", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
				var date = year + '-' + newMonth + '-' + newDate + ' ' + weekDay[day];
				$('#date').text(date);
				var html = "";
				html = html + '<span style="float:left">' + newHour + '</span>';
				html = html + '<span style="width:16px; display:block; float:left">' + ': ' + '</span>';
				html = html + '<span style="float:left">' + newMinute + '</span>';
				html = html + '<span style="width:16px; display:block; float:left">' + ': ' + '</span>';
				html = html + '<span style="float:left">' + newSecond + '</span>';
				$('#clock').html(html);
			}, 1000);
		},
  }
  return Widget;
});