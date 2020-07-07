/**
 * Ajax 工具类
 */
define([], function() {
  return {
    fetchData: function(url, data) {
      return $.ajax({
        url,
        data,
        type: 'get'
      });
    }
  }
});
