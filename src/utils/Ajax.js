/**
 * Ajax 工具类
 */
define("utils/Ajax", [], function() {
  return {
    fetchData: function(url, data) {
      return $.ajax({
        url,
        data
      });
    }
  }
});
