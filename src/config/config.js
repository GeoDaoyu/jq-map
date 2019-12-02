/**
 * 配置类
 */
var Plat = {};

Plat.pages = [
  {
    "code": "Header",
    "uri": "pages/Header/Header",
    "name": "页眉"
  },
  {
    "code": "LeftBar",
    "uri": "pages/LeftBar/LeftBar",
    "name": "左侧面板"
  },
  {
    "code": "RightBar",
    "uri": "pages/RightBar/RightBar",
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
  title: "矢量", // 底图切换的文字说明
  imageUrl: "basemap-vec.png", // 带后缀，方便图片文件替换
  baseLayers: [{
    id: "tdtVecLayer", // baseLayer的id，不可重复
    type: "WebTileLayer", // baseLayer的类型，支持的类型有WebTileLayer, TileLayer, VectorTileLayer
    url: "http://t0.tianditu.com/DataServer?T=vec_w&x={col}&y={row}&l={level}", // baseLayer的url 天地图矢量
    initVisible: true // 初始化底图时的可见性，bool值
  }, {
    id: "tdtCvaLayer-vec",
    type: "WebTileLayer",
    url: "http://t0.tianditu.com/DataServer?T=cva_w&x={col}&y={row}&l={level}", // 天地图矢量注记
    initVisible: true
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
