define('modules/widget',[], function() {
    var Widget = function(options) {
        this.options = $.extend({

        },options);
        this._init();
    };
    Widget.prototype = {
        _init : function(){
            this.bindEvent();
        },
        bindEvent : function(){

        }
    }
    return Widget;
});