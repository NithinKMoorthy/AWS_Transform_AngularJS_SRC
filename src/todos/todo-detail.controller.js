(function() {
  'use strict';

  angular
    .module('todoApp')
    .controller('TodoDetailController', TodoDetailController);

  TodoDetailController.$inject = ['$scope', '$stateParams', '$state', 'TodoService', 'NotificationService'];

  function TodoDetailController($scope, $stateParams, $state, TodoService, NotificationService) {
    $scope.todo = null;
    $scope.loading = false;
    $scope.error = null;
    $scope.confirmingDelete = false;

    $scope.toggleComplete = toggleComplete;
    $scope.requestDelete = requestDelete;
    $scope.confirmDelete = confirmDelete;
    $scope.cancelDelete = cancelDelete;
    $scope.goBack = goBack;

    loadTodo();

    function loadTodo() {
      $scope.loading = true;
      $scope.error = null;

      TodoService.getById($stateParams.id)
        .then(function(todo) {
          $scope.todo = todo;
        })
        .catch(function(err) {
          $scope.error = err.message;
          NotificationService.error(err.message);
        })
        .finally(function() {
          $scope.loading = false;
        });
    }

    function toggleComplete() {
      TodoService.toggleComplete($scope.todo)
        .then(function(updated) {
          $scope.todo = updated;
          NotificationService.success('Todo ' + (updated.completed ? 'completed' : 'reopened'));
        })
        .catch(function(err) {
          NotificationService.error(err.message);
        });
    }

    function requestDelete() {
      $scope.confirmingDelete = true;
    }

    function confirmDelete() {
      TodoService.remove($scope.todo.id)
        .then(function() {
          NotificationService.success('Todo deleted');
          $state.go('todos');
        })
        .catch(function(err) {
          NotificationService.error(err.message);
        });
    }

    function cancelDelete() {
      $scope.confirmingDelete = false;
    }

    function goBack() {
      $state.go('todos');
    }
  }
})();
