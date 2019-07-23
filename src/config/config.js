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
    "code": "LeftBar",
    "uri": "pages/LeftBar",
    "name": "左侧面板"
  },
  {
    "code": "RightBar",
    "uri": "pages/RightBar",
    "name": "右侧面板"
  },
  {
    "code": "BottomBar",
    "uri": "pages/BottomBar",
    "name": "底部面板"
  },
  // {
  //   "code": "BasemapGallery",
  //   "uri": "pages/BasemapGallery",
  //   "name": "底图切换"
  // },
];

Plat.tiandituKey = "01818ec5666329a82714298832c40278"; // 天地图密钥
Plat.basemap = [{
  title: "矢量", // 底图切换的文字说明
  imageUrl: "basemap-vec.png", // 带后缀，方便图片文件替换
  baseLayers: [{
    id: "tdtVecLayer", // baseLayer的id，不可重复
    type: "WebTileLayer", // baseLayer的类型，支持的类型有WebTileLayer, TileLayer, VectorTileLayer
    url: "http://t0.tianditu.com/DataServer?T=vec_c&x={col}&y={row}&l={level}", // baseLayer的url 天地图矢量
    initVisible: true // 初始化底图时的可见性，bool值
  }, {
    id: "tdtCvaLayer-vec",
    type: "WebTileLayer",
    url: "http://t0.tianditu.com/DataServer?T=cva_c&x={col}&y={row}&l={level}", // 天地图矢量注记
    initVisible: true
  }]
}, {
  title: "影像",
  imageUrl: "basemap-img.png",
  baseLayers: [{
    id: "tdtImgLayer",
    type: "WebTileLayer",
    url: "http://t0.tianditu.com/DataServer?T=img_c&x={col}&y={row}&l={level}", // 天地图影像
    maxScale: 577143.73644287116,
    initVisible: false
  }, {
    id: "tdtCvaLayer-img",
    type: "WebTileLayer",
    url: "http://t0.tianditu.com/DataServer?T=cia_c&x={col}&y={row}&l={level}", // 天地图影像注记
    maxScale: 577143.73644287116,
    initVisible: false
  }]
}, {
  title: "地形",
  imageUrl: "basemap-ter.png",
  baseLayers: [{
    id: "tdtTerLayer",
    type: "WebTileLayer",
    url: "http://t0.tianditu.com/DataServer?T=ter_c&x={col}&y={row}&l={level}", // 天地图地形
    maxScale: 577143.73644287116,
    initVisible: false
  }, {
    id: "tdtCvaLayer-terrain",
    type: "WebTileLayer",
    url: "http://t0.tianditu.com/DataServer?T=cta_c&x={col}&y={row}&l={level}", // 天地图地形注记
    maxScale: 577143.73644287116,
    initVisible: false
  }]
}];
