/**
 * dojo配置文件
 * require模块路径
 */
var dojoConfig = {
	parseOnLoad: true,
	paths: {
		'template': '/jq-map/libs/art-template',
		'css': '/jq-map/libs/require-css/css',
	},
	packages: [{
		name: "src",
		location: "/jq-map/src"
	}, {
		name: "pages",
		location: "/jq-map/src/pages"
	}, {
		name: "components",
		location: "/jq-map/src/components"
	}, {
		name: "utils",
		location: "/jq-map/src/utils"
	}, {
		name: "libs",
		location: "/jq-map/libs"
	}]
};
