define('components/RightBar/index', [
  "template",
  "text!components/RightBar/index.art",
  // "css!components/RightBar/index"
], function (template, Tpl) {
  var Widget = function (options) {
    this.options = $.extend({},options);
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
      this._initRightPart();
      this._showRightBar();
    },
    _render: function () {
      var render = template.compile(Tpl);
      var html = render();
      $("#root").append(html);
    },
    _initRightPart: function() {
			var _self = this;
			var right = '#rightContent';
			var html = ''

			html += '<div class="graph-title" id="graph-title-case">'
			html += '<div style="width: 70%;  float: left;">'
			html += '<p class="graph-brand-text"  style="font-size:16px;margin-bottom:3px">城市事件</p>'
			html += '<span class="graph-brand-subtext" style="font-size:12px;color:#999">City Cases</span>'
			html += '</div>'
			html += '<div style="width:30%;float:left;margin-top: 15px;">'
			html += '<a href="cityCase.html"  id="LinktoCase"><img src="images/configure05.png" id="linkcase" style="float: right;"></a>'
			html += '</div>'
			html += '</div>'

			html += '<div style="width: 100%; height: 15%;">'
			html += '<div class="col-sm-12">'

			html += '<div id="numchange" class="col-sm-6" style="text-align: right;height:100%">'
			html += '<div id="aa" class="super-large" style="color: #fbd71e;" data-count="this" data-from="1" data-to="80" data-suffix="" data-duration="1" data-easing="false">'
			html += '</div>'
			html += '<p class="numberp">治理案件数</p>'
			html += '</div>'

			html += '<div id="numchange2" class="col-sm-6" style="text-align: right;height:100%">'
			html += '<div id="bb" class="super-large" style="color: #51e821;" data-count="this" data-from="1" data-to="93" data-suffix="%" data-duration="1" data-easing="false">'
			html += '</div>'
			html += '<p class="numberp">结案率</p>'
			html += '</div>'

			html += '</div>'
			html += '</div>'


			// html += '<div class="graph-title">'
			// html += '<span class="graph-brand-text">城市事件占比统计</span>'
			// html += '<span class="graph-brand-subtext">2016年8月31日</span>'
			// html += '</div>'
			html += '<div id="statusupdate">'
			html += '<div class="xe-widget xe-status-update" data-auto-switch="3">'
			html += '<div class="xe-body"> '
			html += '<ul class="list-unstyled">'
			html += '<li class="listitem" style="opacity: 1;" lon=" -118.266" lat="34.043">'

			html += '<p style="color:#FF69B4">由于连续的暴雨，在菲格罗亚街发生大面积积水，部分地区路面塌陷，已造成33人受困，目前正在及时救援中。'
			html += '</p>'
			html += '</li>'
			html += '<li class="listitem" style="opacity: 1;" lon="-118.2553956" lat="34.0485483">'
			html += '<p style="color:orange">在东二十七号大街附近发现工地违章施工，施工过程中未采取有效防尘措施造成扬尘现象，目前已接到举报。'
			html += '</p>'
			html += '</li>'
			html += '<li class="listitem active" style="opacity: 1;" lon="-118.244" lat="34.057">'
				// html += '<span class="status-date">新增积水点</span>'
			html += '<p>在北希尔街附近发现一辆红色福特车停靠在人行道上，车牌号为：F246K8，目前该车辆已被拖至车管所。'
			html += '</p>'
			html += '</li>'
			html += '</ul>'
			html += '</div>'
			html += '</div>'
			html += '</div>'


			html += '<div style="width:100%;height:25%;margin-top:20px;margin-bottom:20px" id="rightChartOne">'
			html += '</div>'

			html += '<div class="graph-title" id="graph-title-safe">'
			html += '<div style="width: 70%;  float: left;">'
			html += '<p class="graph-brand-text" style="font-size:16px;margin-bottom:3px">水雨情</p>'
			html += '<span class="graph-brand-subtext" style="font-size:12px;color:#999">Water and Rainfall</span>'
			html += '</div>'
			html += '<div style="width:30%;float:left;margin-top: 15px;">'
			html += '<a href="citySafe.html" id="LinktoSafe"><img src="images/configure05.png" id="linksafe" style="float: right;"></a>'
			html += '</div>'
			html += '</div>'
			html += '<div id="precipitation"style="width:100%;height:30%;    margin-top: 20px;">'
			html += '</div>'
			$(right).html(html);
			$('.graph-title').css('border-left', '5px solid #00b4ff');

			_self.myChart4 = echarts.init(document.getElementById('rightChartOne'));
			option = {

				tooltip: {
					trigger: 'axis',
					axisPointer: { // 坐标轴指示器，坐标轴触发有效
						type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
					}
				},
				grid: {
					left: '1%',
					right: '6%',
					bottom: '3%',
					top: '5%',
					containLabel: true
				},
				xAxis: [{
					type: 'value',
					axisLabel: {
						textStyle: {
							color: "rgba(255,255,255,0.8)"
						}
					}
				}],

				yAxis: [{
					type: 'category',
					data: ['其他事件', '黑车拉客', '施工占道', '无照经营', '胡乱停放'],
					axisTick: {
						alignWithLabel: true
					},
					axisLabel: {
						textStyle: {
							color: "rgba(255,255,255,0.8)"
						}
					}
				}],
				series: [{
					name: '事件总数',
					type: 'bar',
					barWidth: '40%',
					data: [{
						value: 14,
						itemStyle: {
							normal: {
								color: 'rgba(181, 195, 52,0.7)',
							},
						},
					}, {
						value: 16,
						itemStyle: {
							normal: {
								color: 'rgba(233, 124, 36,0.7)',
							},
						},
					}, {
						value: 17,
						itemStyle: {
							normal: {
								color: 'rgba(253, 207, 16,0.7)',
							},
						},
					}, {
						value: 23,
						itemStyle: {
							normal: {
								color: 'rgba(38, 114, 112,0.7)',
							},
						},
					}, {
						value: 24,
						itemStyle: {
							normal: {
								color: 'rgba(193, 40, 47,0.7)',
							},
						},
					}],
				}]
			};



			_self.myChart4.setOption(option);
			$(window).on('resize', function(e) {
				_self.myChart4.resize();
			})
			_self.myChart5 = echarts.init(document.getElementById('precipitation'));
			var option = {
				tooltip: {
					trigger: 'axis',
					axisPointer: { // 坐标轴指示器，坐标轴触发有效
						type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
					}
				},
				grid: {
					right: '10%',
				},
				legend: {
					data: ['平均降雨量', '实时降雨量'],
					textStyle: {
						color: 'rgba(255, 255, 255,0.8)'
					}
				},
				color: ['#ffcc00', '#99ffff'],
				toolbox: {
					show: true,
					feature: {
						dataZoom: {
							yAxisIndex: 'none'
						},
						dataView: {
							readOnly: false
						},
						magicType: {
							type: ['line', 'bar']
						},
						restore: {},
						saveAsImage: {}
					}
				},
				xAxis: {
					name: '时',
					type: 'category',
					boundaryGap: false,
					data: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12',
						'13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24'
					],
					axisLabel: {
						textStyle: {
							color: "rgba(255,255,255,0.8)"
						}
					},
					nameTextStyle: {
						color: "rgba(255,255,255,0.8)"
					}
				},
				yAxis: {
					name: '降雨量',
					type: 'value',

					// max:10,
					// min:0,
					axisLabel: {
						textStyle: {
							color: "rgba(255,255,255,0.8)"
						}
					},
					nameTextStyle: {
						color: "rgba(255,255,255,0.8)"
					}

				},
				series: [{
					name: '平均降雨量',
					type: 'line',
					symbolSize: 10,
					data: [1, 1.5, 1.5, 2, 2, 3, 8.5, 8, 8.5, 7.4, 7.5, 8.4,
						7.5, 6.4, 6.2, 7.4, 8.5, 6, 3, 4, 3, 2, 2.5, 1
					],
				}, {
					name: '实时降雨量',
					type: 'line',
					symbolSize: 10,
					data: [],
				}]
			};
			_self.myChart5.setOption(option);
			$(window).on('resize', function(e) {
				_self.myChart5.resize();
			})
			var date = new Date();
			_self.h = date.getHours();
			var dataPre = [];
			for (var i = 0; i < _self.h; i++) {
				dataPre.push(Math.round(Math.random() * 100) / (Math.pow(10, 1)));
			}
			var options2 = _self.myChart5.getOption();
			options2.series[1].data = dataPre;
			_self.myChart5.setOption(options2);
			_self.myChart5.resize()
			var c2 = $('#gauge-4-2');
			var options = {
				geometry: {
					startAngle: 180,
					endAngle: 0
				},
				rangeContainer: {
					palette: 'pastel',
					ranges: [{
						startValue: 0,
						endValue: 25,
						color: '#8dc63f'
					}, {
						startValue: 25,
						endValue: 50,
						color: '#5cceb7'
					}, {
						startValue: 50,
						endValue: 75,
						color: '#ffba00'
					}, {
						startValue: 75,
						endValue: 100,
						color: '#cc3f44'
					}, ],
					width: 10,
				},
				scale: {
					startValue: 0,
					endValue: 100,
					majorTick: {
						tickInterval: 25,
						width: 1,
						length: 10,
						color: '#000000'
					},
					label: {
						font: {
							color: '#FFFFFF',
							size: 15,
						},
					}
				}
			};
			// c2.dxCircularGauge($.extend(true, {}, options, {
			// 	value: 22,
			// }));
		},
    _showRightBar: function() {
			$('.sideBar.right').removeClass('opacity0').removeClass('fadeOutRight').addClass('animated fadeInRight');
		},
  }
  return Widget;
});