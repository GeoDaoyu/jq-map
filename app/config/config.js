/**
 * 配置类
 */
window.Plat = {};
window.Plat.Widgets = {};

window.Config = {
  // 天地图密钥
  tiandituKey: "01818ec5666329a82714298832c40278",
  /* 底图切换配置文件
   *   basemap为一个数组，每一项对应一个底图
   *   一个底图中，baseLayers为一个数组，对应底图中包含的图层，
   */
  basemap: [{
    title: "矢量", // 底图切换的文字说明
    imageUrl: "basemap-vec.png",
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
  }]
};