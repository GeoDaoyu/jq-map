/**
 * 配置类
 */
var Plat = {};

Plat.pages = [
  {
    "code": "Header",
    "uri": "pages/Header",
    "name": "页眉"
  },
  {
    "code": "MenuTree",
    "uri": "pages/MenuTree",
    "name": "菜单树"
  },
  {
    "code": "LeftBar",
    "uri": "pages/LeftBar",
    "name": "左侧面板"
  },
  {
    "code": "RightBar",
    "uri": "pages/RightBar",
    "name": "右侧面板"
  },
  // {
  //   "code": "BottomBar",
  //   "uri": "pages/BottomBar/BottomBar",
  //   "name": "底部面板"
  // },
];

Plat.tiandituKey = "01818ec5666329a82714298832c40278"; // 天地图密钥
Plat.basemap = [{
  title: "蓝黑色中文中国基础地图",
  baseLayers: [{
    id: "ChinaOnlineStreetPurplishBlue",
    type: "TileLayer",
    url: "http://cache1.arcgisonline.cn/arcgis/rest/services/ChinaOnlineStreetPurplishBlue/MapServer",
  }]
}];

Plat.geojson = [{
  id: "air",
  source: "air.geojson",
  title: "空气监测站",
  popupTemplate: {
    title: "空气监测站: {站点名称}",
    content: "{*}"
  }
}];
