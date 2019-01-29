/**
 * dojo配置文件
 */
var dojoConfig = {
	parseOnLoad: true,
	paths: {
		'template': '/jq-map/libs/art-template',
		'css': '/jq-map/libs/require-css/css',
	},
	packages: [{
		name: "app",
		location: "/jq-map/app"
	}, {
		name: "modules",
		location: "/jq-map/app/modules"
	}, {
		name: "utils",
		location: "/jq-map/app/utils"
	}, {
		name: "system",
		location: "/jq-map/app/system"
	}, {
		name: "libs",
		location: "/jq-map/libs"
	}]
};
