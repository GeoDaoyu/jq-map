define([], function () {
  return [
    {
      title: "流域概况",
      layers: [
        {
          id: "air",
          source: "air.geojson",
          title: "空气监测站",
          popupTemplate: {
            title: "空气监测站: {站点名称}",
            content: "{*}",
          },
        },
        {
          id: "air",
          source: "air.geojson",
          title: "空气监测站",
          popupTemplate: {
            title: "空气监测站: {站点名称}",
            content: "{*}",
          },
        },
      ],
    },
    {
      title: "示范工程",
      layers: [
        {
          id: "air",
          source: "air.geojson",
          title: "空气监测站",
          popupTemplate: {
            title: "空气监测站: {站点名称}",
            content: "{*}",
          },
        },
        {
          id: "air",
          source: "air.geojson",
          title: "空气监测站",
          popupTemplate: {
            title: "空气监测站: {站点名称}",
            content: "{*}",
          },
        },
      ],
    },
    {
      title: "生态环境",
    },
    {
      title: "基础监测",
    },
    {
      title: "人工智能评价",
    },
    {
      title: "精细化评价",
    },
  ];
});
