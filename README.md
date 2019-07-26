# jq-map

jq-map是一个前端Web GIS开发应用模板。
遵循AMD规范，组件化思想。

## 特点

+ 丰富的Echarts图表展示
+ 细腻的样式和动画

## 目录结构

目录结构如下:

```
jq-map
├── favicon.ico              # 网页图标
├── index.html               # 主页
├── libs                     # 第三方依赖
├── README.md                # 说明
└── src                      # 源代码目录
    ├── index.js             # 全局入口文件
    ├── assets               # 全局资源文件
    ├── components           # 公共组件
    │   ├── Title            # 标题组件
    │   │   ├── index.art    # html模板
    │   │   ├── index.css    # 局部样式文件
    │   │   └── index.js     # 局部入口文件
    │   └── ...
    ├── config               # 配置文件
    ├── css                  # 全局样式文件
    └── pages                # 页面容器
        ├── Map              # 地图视图
        │   ├── index.art    # html模板
        │   ├── index.css    # 局部样式文件
        │   └── index.js     # 局部入口文件
        └── ...
```

## 部署启动

部署以tomcat为例，下载文件到tomcat的webapps目录。启动tomcat。
以` http://localhost:8080/jq-map/index.html ` 访问。

## 后续计划

+ 增加loading页面
+ 拆分出基础的Chart组件到utils中，然后每种不同的echart图表都基于该组件
+ 补充代码注释
+ 清理控制台中Sources下的uuid文件夹
+ require模块不报错，尝试增加try catch解决
+ 减少index.html中的加载，尽量按需加载 (echarts、mCustomScrollbaramd按需加载)
+ Chart模块的dom，入参改为#id的形式,用$("#id")[0]去取值