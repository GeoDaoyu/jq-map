define('pages/Map/index', [
  "esri/layers/TileLayer",
  "esri/layers/VectorTileLayer",
  "esri/Map",
  "esri/layers/WebTileLayer",
  "esri/views/MapView",
  "esri/geometry/SpatialReference",
  "esri/layers/support/TileInfo",
  "esri/geometry/Point",
  "template",
  "text!pages/Map/index.art",
  "css!pages/Map/index"
], function (TileLayer, VectorTileLayer, Map, 
  WebTileLayer, MapView, SpatialReference, 
  TileInfo, Point, template, 
  Tpl) {
  var Widget = function (options) {
    this.options = $.extend({}, options);
    this.domId = 'map';
    this.basemap = window.Plat.basemap;
    this._init();
  };

  Widget.prototype = {
    _init: function () {
      this._render();
      this._initMap();
    },
    _render: function () {
      var data = {
        domId: this.domId
      }
      var render = template.compile(Tpl);
      var html = render(data);
      $("#root").append(html);
    },
    _initMap: function () {
      var tileInfo = new TileInfo({
        dpi: 90.71428571427429,
        rows: 256,
        cols: 256,
        compressionQuality: 0,
        origin: {
          x: -180,
          y: 90
        },
        spatialReference: {
          wkid: 4490
        },
        lods: [{
            level: 2,
            levelValue: 2,
            resolution: 0.3515625,
            scale: 147748796.52937502
          },
          {
            level: 3,
            levelValue: 3,
            resolution: 0.17578125,
            scale: 73874398.264687508
          },
          {
            level: 4,
            levelValue: 4,
            resolution: 0.087890625,
            scale: 36937199.132343754
          },
          {
            level: 5,
            levelValue: 5,
            resolution: 0.0439453125,
            scale: 18468599.566171877
          },
          {
            level: 6,
            levelValue: 6,
            resolution: 0.02197265625,
            scale: 9234299.7830859385
          },
          {
            level: 7,
            levelValue: 7,
            resolution: 0.010986328125,
            scale: 4617149.8915429693
          },
          {
            level: 8,
            levelValue: 8,
            resolution: 0.0054931640625,
            scale: 2308574.9457714846
          },
          {
            level: 9,
            levelValue: 9,
            resolution: 0.00274658203125,
            scale: 1154287.4728857423
          },
          {
            level: 10,
            levelValue: 10,
            resolution: 0.001373291015625,
            scale: 577143.73644287116
          },
          {
            level: 11,
            levelValue: 11,
            resolution: 0.0006866455078125,
            scale: 288571.86822143558
          },
          {
            level: 12,
            levelValue: 12,
            resolution: 0.00034332275390625,
            scale: 144285.93411071779
          },
          {
            level: 13,
            levelValue: 13,
            resolution: 0.000171661376953125,
            scale: 72142.967055358895
          },
          {
            level: 14,
            levelValue: 14,
            resolution: 8.58306884765625e-005,
            scale: 36071.483527679447
          },
          {
            level: 15,
            levelValue: 15,
            resolution: 4.291534423828125e-005,
            scale: 18035.741763839724
          },
          {
            level: 16,
            levelValue: 16,
            resolution: 2.1457672119140625e-005,
            scale: 9017.8708819198619
          },
          {
            level: 17,
            levelValue: 17,
            resolution: 1.0728836059570313e-005,
            scale: 4508.9354409599309
          },
          {
            level: 18,
            levelValue: 18,
            resolution: 5.3644180297851563e-006,
            scale: 2254.4677204799655
          },
          {
            level: 19,
            levelValue: 19,
            resolution: 2.68220901489257815e-006,
            scale: 1127.23386023998275
          },
          {
            level: 20,
            levelValue: 20,
            resolution: 1.341104507446289075e-006,
            scale: 563.616930119991375
          }
        ]
      });

      var baseLayers = [];
      var basemapLen = this.basemap.length;
      for (var i = 0; i < basemapLen; i++) {
        var baseLayerLen = this.basemap[i].baseLayers.length
        for (var j = 0; j < baseLayerLen; j++) {
          var tempLayer = null;
          switch (this.basemap[i].baseLayers[j].type) {
            case "WebTileLayer":
              var url = this.basemap[i].baseLayers[j].url.indexOf("tianditu") > -1 ?
                this.basemap[i].baseLayers[j].url + "&tk=" + window.Plat.tiandituKey :
                this.basemap[i].baseLayers[j].url;
              tempLayer = new WebTileLayer(url, {
                tileInfo: tileInfo,
                id: this.basemap[i].baseLayers[j].id,
                visible: this.basemap[i].baseLayers[j].initVisible,
                maxScale: this.basemap[i].baseLayers[j].maxScale,
              })
              break;
            case "TileLayer":
              tempLayer = new TileLayer({
                url: this.basemap[i].baseLayers[j].url,
                id: this.basemap[i].baseLayers[j].id,
                visible: this.basemap[i].baseLayers[j].initVisible,
                minScale: 4617149.8915429693
              });
              break;
            case "VectorTileLayer":
              tempLayer = new VectorTileLayer({
                url: this.basemap[i].baseLayers[j].url,
                id: this.basemap[i].baseLayers[j].id,
                visible: this.basemap[i].baseLayers[j].initVisible,
                minScale: 4617149.8915429693
              });
              break;
          }
          baseLayers.push(tempLayer);
        }
      }
      var map = new Map({
        basemap: {
          baseLayers
        }
      });

      this.mapView = new MapView({
        container: this.domId,
        map: map,
        spatialReference: {
          wkid: 4490
        },
        constraints: {
          rotationEnabled: false
        },
        center: new Point({
          x: 120,
          y: 30,
          spatialReference: new SpatialReference({
            wkid: 4490
          })
        }),
        scale: 2300000
      });
      this.mapView.ui.remove("attribution");
      this.mapView.ui.remove("zoom");
    }
  }
  return Widget;
});