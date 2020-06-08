define([
  "esri/layers/GeoJSONLayer",
  "utils/BubbleLayer",
  "esri/PopupTemplate",
], function(GeoJSONLayer, BubbleLayer, PopupTemplate) {
  const Widget = function(config) {
    this.config = config;
    this.map = window.Plat.mapView.map;
  };

  Widget.prototype = {
    visibleLayer: function(index, visible) {
      if (visible) {
        this.addLayer(index);
      } else {
        this.removeLayer(index);
      }
    },
    addLayer: function(index) {
      const [menuIndex, layerIndex] = index.split("-");
      const layerInfo = this.config[menuIndex].layers[layerIndex];
      let layer = void(0);
      if (layerInfo.type === "GeoJSONLayer") {
        layer = this.createGeoJSONLayer(layerInfo);
      } else if (layerInfo.type === "BubbleLayer") {
        layer = this.createBubbleLayer(layerInfo);
      }
      this.map.add(layer);
    },
    removeLayer: function(index) {
      const [menuIndex, layerIndex] = index.split("-");
      const { id } = this.config[menuIndex].layers[layerIndex];
      const layer = this.map.findLayerById(id);
      layer && this.map.remove(layer);
    },

    createGeoJSONLayer: function(layer) {
      const popupTemplate = new PopupTemplate({
        title: layer.popupTemplate.title,
        content: layer.popupTemplate.content
      });
      return new GeoJSONLayer({
        id: layer.id,
        url: `./servers/${layer.source}`,
        popupTemplate
      });;
    },
    /**
     * 自定义涟漪图层
     */
    createBubbleLayer: function(layer) {
      return new BubbleLayer({
        id: layer.id
      });;
    }
  };
  return Widget;
});
