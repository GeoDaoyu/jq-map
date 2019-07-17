define('components/BottomBar/index', [
  "template",
  "text!components/BottomBar/index.art",
  // "css!components/BottomBar/index"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
      this._initBottomPart();
      this._showBottomBar();
    },
    _render: function () {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
    },
    _initBottomPart: function () {
			var _self = this;
			var bottom = '#bottomContent';


			//分3列显示
			html = ''
			html += '<div class="row-8 col-lg-12 col-md-12 col-sm-12" style="margin-top:20px">'
			html += '<div class="col-lg-6 col-md-6 col-sm-6" id="bottomLeftPart">'
			html += '<ul class="list-unstyled list-unstyled_new">'
			html += '<li lon="-118.2553956" lat="34.0485483">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case9.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
				// html += '<p class="itemp";>在白云路和北京路交叉口一批学生正在聚集疑似发生游行活动,据知情人士称,游行原因可能是抗议取消午休等教育部新出台的各项规定</p>'
			html += '<p class="itemp";>街面秩序：无照经营游商；无营业执照,未经许可在城市道路、公共场所从事流动性经营行为</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.2433156" lat="34.0395907">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/icon_9.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp";>施工管理：施工废弃料；在公共场所未按规定时间和地点堆放的建筑垃圾、工程渣土的现象</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.2516459" lat="34.0468889">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/icon_9.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp";>施工管理：施工废弃料；在公共场所未按规定时间和地点堆放的建筑垃圾、工程渣土的现象</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.226665" lat="34.040141">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case5.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp">街面秩序：机动车乱停放；在未经许可、未合法设置停车泊位的地点停放机动车辆</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.2433116" lat="34.0260939">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/icon_3.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp">施工管理：工地扬尘；施工过程中或者施工堆料未采取有效防尘措施造成扬尘现象</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.239961" lat="34.04395" >'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/icon_1.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp">突发事件：道路积水；道路（桥涵）大面积积水，影响通行的现象</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '</ul>'
			html += '</div>'
			html += '<div class="col-lg-6 col-md-6 col-sm-6" id="bottomRightPart">'
			html += '<ul class="list-unstyled list-unstyled_new">'
			html += '<li lon="-118.22716" lat="34.042327">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case5.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp";>街面秩序：机动车乱停放；在未经许可、未合法设置停车泊位的地点停放机动车辆</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.257402" lat="34.040901">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case5.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp";>街面秩序：无照经营游商；无营业执照,未经许可在城市道路、公共场所从事流动性经营行为</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.226665" lat="34.040141">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case5.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp";>街面秩序：机动车乱停放；在未经许可、未合法设置停车泊位的地点停放机动车辆</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.225245" lat="34.047573">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/icon_10.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp">施工管理：施工占道；施工过程中未经审批擅自占道的现象</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.2692656" lat="34.04343591">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case5.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp">街面秩序：无照经营游商；无营业执照,未经许可在城市道路、公共场所从事流动性经营行为</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '<li lon="-118.225245" lat="34.047573">'
			html += '<div class="row bottomItem">'
			html += '<div class="trafficSpan col-lg-1 col-sm-1 col-xs-1">'
				// html += '<span class="glyphicon glyphicon-ban-circle" style="font-size: 30px;color: orange;padding-top: 2px;"></span>'
			html += '<div style="width:100%;height:100%">'
			html += '<img class="caseicon" src="images/icons/case5.png">'
			html += '</div>'
			html += '</div>'
			html += '<div class="trafficItem col-lg-11 col-sm-11 col-xs-11">'
			html += '<p class="timep">31/8/2016 09:13:43</p>'
			html += '<p class="itemp">街面秩序：机动车乱停放；在未经许可、未合法设置停车泊位的地点停放机动车辆</p>'
			html += '</div>'
			html += '</div>'
			html += '</li>'
			html += '</ul>'
			html += '</div>'

			html += '</div>'
			$(bottom).html(html);
			// $('#bottomLeftPart').vTicker({
			// 	speed: 500, //滚动速度，单位毫秒。
			// 	pause: 3000, //暂停时间，就是滚动一条之后停留的时间，单位毫秒。
			// 	showItems: 1, //显示内容的条数。
			// 	animation: 'fade', //动画效果，默认是fade，淡出。
			// 	mousePause: true, //鼠标移动到内容上是否暂停滚动，默认为true。
			// 	height: 200, //滚动内容的高度。
			// 	direction: 'up' //滚动的方向，默认为up向上，down则为向下滚动。
			// });
			// $('#bottomRightPart').vTicker({
			// 	speed: 500, //滚动速度，单位毫秒。
			// 	pause: 3000, //暂停时间，就是滚动一条之后停留的时间，单位毫秒。
			// 	showItems: 1, //显示内容的条数。
			// 	animation: 'fade', //动画效果，默认是fade，淡出。
			// 	mousePause: true, //鼠标移动到内容上是否暂停滚动，默认为true。
			// 	height: 200, //滚动内容的高度。
			// 	direction: 'up' //滚动的方向，默认为up向上，down则为向下滚动。
			// });
			// _self.ulStatusUpdate()

		},
    _showBottomBar: function () {
			$('.bottomBar').removeClass('opacity0').removeClass('fadeOutDown').addClass('animated fadeInUp');
		},
  }
  return Widget;
});