(function() {
  'use strict';

  angular
    .module('todoApp')
    .controller('TodoListController', TodoListController);

  TodoListController.$inject = ['$scope', '$rootScope', 'TodoService', 'NotificationService'];

  function TodoListController($scope, $rootScope, TodoService, NotificationService) {
    $scope.todos = [];
    $scope.loading = false;
    $scope.error = null;
    $scope.filterStatus = 'all';
    $scope.searchText = '';
    $scope.confirmingDeleteId = null;

    $scope.loadTodos = loadTodos;
    $scope.setFilter = setFilter;
    $scope.toggleComplete = toggleComplete;
    $scope.requestDelete = requestDelete;
    $scope.confirmDelete = confirmDelete;
    $scope.cancelDelete = cancelDelete;

    loadTodos();

    $scope.$watch('searchText', function(newVal, oldVal) {
      if (newVal !== oldVal) {
        $scope.filteredCount = getFilteredCount();
      }
    });

    function loadTodos() {
      $scope.loading = true;
      $scope.error = null;

      TodoService.getAll()
        .then(function(todos) {
          $scope.todos = todos;
          $scope.filteredCount = getFilteredCount();
          updateActiveCount(todos);
        })
        .catch(function(err) {
          $scope.error = err.message;
          NotificationService.error(err.message);
        })
        .finally(function() {
          $scope.loading = false;
        });
    }

    function setFilter(status) {
      $scope.filterStatus = status;
      $scope.filteredCount = getFilteredCount();
    }

    function toggleComplete(todo) {
      TodoService.toggleComplete(todo)
        .then(function(updated) {
          var index = $scope.todos.findIndex(function(t) { return t.id === updated.id; });
          if (index !== -1) {
            $scope.todos[index] = updated;
          }
          updateActiveCount($scope.todos);
          NotificationService.success('Todo ' + (updated.completed ? 'completed' : 'reopened'));
        })
        .catch(function(err) {
          NotificationService.error(err.message);
        });
    }

    function requestDelete(todoId) {
      $scope.confirmingDeleteId = todoId;
    }

    function confirmDelete(todoId) {
      TodoService.remove(todoId)
        .then(function() {
          $scope.todos = $scope.todos.filter(function(t) { return t.id !== todoId; });
          $scope.confirmingDeleteId = null;
          updateActiveCount($scope.todos);
          NotificationService.success('Todo deleted');
        })
        .catch(function(err) {
          NotificationService.error(err.message);
        });
    }

    function cancelDelete() {
      $scope.confirmingDeleteId = null;
    }

    function getFilteredCount() {
      if (!$scope.todos) return 0;
      var filtered = $scope.todos;
      if ($scope.filterStatus === 'active') {
        filtered = filtered.filter(function(t) { return !t.completed; });
      } else if ($scope.filterStatus === 'completed') {
        filtered = filtered.filter(function(t) { return t.completed; });
      }
      if ($scope.searchText && $scope.searchText.trim()) {
        var search = $scope.searchText.toLowerCase().trim();
        filtered = filtered.filter(function(t) {
          return t.title.toLowerCase().indexOf(search) !== -1;
        });
      }
      return filtered.length;
    }

    function updateActiveCount(todos) {
      var activeCount = todos.filter(function(t) { return !t.completed; }).length;
      $rootScope.activeCount = activeCount;
    }
  }
})();
