(function() {
  'use strict';

  angular
    .module('todoApp')
    .filter('todoFilter', todoFilter);

  function todoFilter() {
    return function(todos, filterStatus, searchText) {
      if (!angular.isArray(todos)) {
        return [];
      }

      var filtered = todos;

      if (filterStatus === 'active') {
        filtered = filtered.filter(function(todo) {
          return !todo.completed;
        });
      } else if (filterStatus === 'completed') {
        filtered = filtered.filter(function(todo) {
          return todo.completed;
        });
      }

      if (searchText && searchText.trim().length > 0) {
        var search = searchText.toLowerCase().trim();
        filtered = filtered.filter(function(todo) {
          return todo.title.toLowerCase().indexOf(search) !== -1;
        });
      }

      return filtered;
    };
  }
})();
