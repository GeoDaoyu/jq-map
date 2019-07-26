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
      var baseLayers = [];
      var basemapLen = this.basemap.length;
      for (var i = 0; i < basemapLen; i++) {
        var baseLayerLen = this.basemap[i].baseLayers.length
        for (var j = 0; j < baseLayerLen; j++) {
          var tempLayer = null;
          var tempLayer = new WebTileLayer({
            id: this.basemap[i].baseLayers[j].id,
            urlTemplate: this.basemap[i].baseLayers[j].url + "&tk=" + window.Plat.tiandituKey,
            subDomains: ['t0'],
            visible: this.basemap[i].baseLayers[j].initVisible,
            maxScale: this.basemap[i].baseLayers[j].maxScale
          });
          baseLayers.push(tempLayer);
        }
      }
      baseLayers.push(tempLayer);
      var map = new Map({
        basemap: {
          baseLayers
        }
      });

      this.mapView = new MapView({
        container: this.domId,
        map: map,
        zoom: 7,
        center: [104.7, 30.67]
      });
      this.mapView.ui.remove("attribution");
      this.mapView.ui.remove("zoom");
    }
  }
  return Widget;
});