(function() {
  'use strict';

  angular
    .module('todoApp')
    .factory('TodoService', TodoService);

  TodoService.$inject = ['$http', '$rootScope'];

  function TodoService($http, $rootScope) {
    var API_URL = 'http://localhost:3001/todos';

    var service = {
      getAll: getAll,
      getById: getById,
      create: create,
      update: update,
      patch: patch,
      remove: remove,
      toggleComplete: toggleComplete
    };

    return service;

    function getAll() {
      return $http.get(API_URL)
        .then(function(response) {
          return response.data;
        })
        .catch(handleError);
    }

    function getById(id) {
      return $http.get(API_URL + '/' + id)
        .then(function(response) {
          return response.data;
        })
        .catch(handleError);
    }

    function create(todo) {
      var now = new Date().toISOString();
      var newTodo = angular.extend({}, todo, {
        completed: false,
        createdAt: now,
        updatedAt: now
      });

      return $http.post(API_URL, newTodo)
        .then(function(response) {
          broadcastUpdate('created');
          return response.data;
        })
        .catch(handleError);
    }

    function update(id, todo) {
      var updatedTodo = angular.extend({}, todo, {
        updatedAt: new Date().toISOString()
      });

      return $http.put(API_URL + '/' + id, updatedTodo)
        .then(function(response) {
          broadcastUpdate('updated');
          return response.data;
        })
        .catch(handleError);
    }

    function patch(id, changes) {
      changes.updatedAt = new Date().toISOString();

      return $http.patch(API_URL + '/' + id, changes)
        .then(function(response) {
          broadcastUpdate('patched');
          return response.data;
        })
        .catch(handleError);
    }

    function remove(id) {
      return $http.delete(API_URL + '/' + id)
        .then(function(response) {
          broadcastUpdate('deleted');
          return response.data;
        })
        .catch(handleError);
    }

    function toggleComplete(todo) {
      return patch(todo.id, { completed: !todo.completed });
    }

    function broadcastUpdate(action) {
      $rootScope.$broadcast('todos:updated', { action: action });
    }

    function handleError(error) {
      var message = 'An unexpected error occurred';
      if (error.status === 404) {
        message = 'Todo not found';
      } else if (error.status === 0) {
        message = 'Unable to connect to the server';
      } else if (error.data && error.data.message) {
        message = error.data.message;
      }
      throw { message: message, status: error.status };
    }
  }
})();
