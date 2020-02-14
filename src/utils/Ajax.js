/**
 * ajax 工具类
 */
define("utils/ajax", [], function() {
  return {
    fetchData: function(url, data) {
      return $.ajax({
        url,
        data
      });
    }
  }
});
