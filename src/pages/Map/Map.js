define("pages/Map/Map", [
  "esri/Map",
  "esri/layers/WebTileLayer",
  "esri/views/MapView",
  "esri/layers/GeoJSONLayer",
  "esri/PopupTemplate",
  "utils/BubbleLayer",
  "template",
  "text!pages/Map/Map.art",
  "css!pages/Map/Map"
], function(
  Map,
  WebTileLayer,
  MapView,
  GeoJSONLayer,
  PopupTemplate,
  BubbleLayer,
  template,
  Tpl
) {
  var Widget = function(options) {
    this.options = $.extend({}, options);
    this.domId = "map";
    this.basemap = window.Plat.basemap;
    this.geojson = window.Plat.geojson;
    this._init();
  };

  Widget.prototype = {
    _init: function() {
      this._render();
      this._initMap();
    },
    _render: function() {
      var data = {
        domId: this.domId
      };
      var render = template.compile(Tpl);
      var html = render(data);
      $("#root").append(html);
    },
    /**
     * 初始化 地图
     */
    _initMap: function() {
      var baseLayers = this._initBaseLayers();

      var map = new Map({
        basemap: {
          baseLayers
        }
      });
      var geojsonLayers = this._initGeoJSONLayers();
      map.addMany(geojsonLayers);

      var bubbleLayer = this._initBubbleLayer();
      map.add(bubbleLayer);

      this.mapView = new MapView({
        container: this.domId,
        map: map,
        zoom: 7,
        center: [104.7, 30.67],
        popup: {
          defaultPopupTemplateEnabled: true,
        }
      });
      this.mapView.ui.remove("attribution");
      this.mapView.ui.remove("zoom");
    },
    /**
     * 初始化 底图
     */
    _initBaseLayers: function() {
      const layers = [];
      this.basemap.forEach((v, i) => {
        v.baseLayers.forEach((v, i) => {
          let tempLayer = new WebTileLayer({
            id: v.id,
            urlTemplate: `${v.url}&tk=${window.Plat.tiandituKey}`,
            subDomains: ["t0"],
            visible: v.visible
          });
          layers.push(tempLayer);
        });
      });
      return layers;
    },
    /**
     * 初始化 GeoJSON图层
     */
    _initGeoJSONLayers: function() {
      const layers = [];
      this.geojson.forEach((v, i) => {
        let popupTemplate = new PopupTemplate({
          title: v.popupTemplate.title,
          content: v.popupTemplate.content
        });
        let tempLayer = new GeoJSONLayer({
          id: v.id,
          url: `./servers/${v.source}`,
        });
        layers.push(tempLayer);
      });
      return layers;
    },
    /**
     * 初始化 自定义涟漪图层
     */
    _initBubbleLayer: function() {
      let layer = new BubbleLayer({
        id: 'bubble'
      });
      return layer;
    }

  };
  return Widget;
});
