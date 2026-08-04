(function() {
  'use strict';

  angular
    .module('todoApp')
    .controller('TodoFormController', TodoFormController);

  TodoFormController.$inject = ['$scope', '$stateParams', '$state', 'TodoService', 'NotificationService'];

  function TodoFormController($scope, $stateParams, $state, TodoService, NotificationService) {
    $scope.todo = {
      title: '',
      description: ''
    };
    $scope.isEditing = !!$stateParams.id;
    $scope.loading = false;
    $scope.submitting = false;
    $scope.error = null;
    $scope.pageTitle = $scope.isEditing ? 'Edit Todo' : 'Create Todo';

    $scope.submitForm = submitForm;
    $scope.cancel = cancel;

    if ($scope.isEditing) {
      loadTodo();
    }

    function loadTodo() {
      $scope.loading = true;
      $scope.error = null;

      TodoService.getById($stateParams.id)
        .then(function(todo) {
          $scope.todo = {
            id: todo.id,
            title: todo.title,
            description: todo.description || '',
            completed: todo.completed,
            createdAt: todo.createdAt,
            updatedAt: todo.updatedAt
          };
        })
        .catch(function(err) {
          $scope.error = err.message;
          NotificationService.error(err.message);
        })
        .finally(function() {
          $scope.loading = false;
        });
    }

    function submitForm() {
      if ($scope.todoForm.$invalid) {
        return;
      }

      $scope.submitting = true;
      $scope.error = null;

      var operation;
      if ($scope.isEditing) {
        operation = TodoService.update($scope.todo.id, $scope.todo);
      } else {
        operation = TodoService.create($scope.todo);
      }

      operation
        .then(function() {
          var message = $scope.isEditing ? 'Todo updated' : 'Todo created';
          NotificationService.success(message);
          $state.go('todos');
        })
        .catch(function(err) {
          $scope.error = err.message;
          NotificationService.error(err.message);
        })
        .finally(function() {
          $scope.submitting = false;
        });
    }

    function cancel() {
      $state.go('todos');
    }
  }
})();
