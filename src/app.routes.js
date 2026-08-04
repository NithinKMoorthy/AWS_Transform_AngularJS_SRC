(function() {
  'use strict';

  angular
    .module('todoApp')
    .config(routeConfig);

  routeConfig.$inject = ['$stateProvider', '$urlRouterProvider'];

  function routeConfig($stateProvider, $urlRouterProvider) {
    $urlRouterProvider.otherwise('/todos');

    $stateProvider
      .state('todos', {
        url: '/todos',
        templateUrl: 'src/todos/todo-list.html',
        controller: 'TodoListController'
      })
      .state('todoNew', {
        url: '/todos/new',
        templateUrl: 'src/todos/todo-form.html',
        controller: 'TodoFormController'
      })
      .state('todoDetail', {
        url: '/todos/:id',
        templateUrl: 'src/todos/todo-detail.html',
        controller: 'TodoDetailController'
      })
      .state('todoEdit', {
        url: '/todos/:id/edit',
        templateUrl: 'src/todos/todo-form.html',
        controller: 'TodoFormController'
      });
  }
})();
