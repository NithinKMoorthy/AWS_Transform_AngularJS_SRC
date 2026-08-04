(function() {
  'use strict';

  angular
    .module('todoApp')
    .factory('NotificationService', NotificationService);

  NotificationService.$inject = ['$rootScope', '$timeout'];

  function NotificationService($rootScope, $timeout) {
    var service = {
      success: success,
      error: error,
      clear: clear
    };

    return service;

    function success(message) {
      show('success', message);
    }

    function error(message) {
      show('error', message);
    }

    function clear() {
      $rootScope.$broadcast('notification:clear');
    }

    function show(type, message) {
      $rootScope.$broadcast('notification:show', {
        type: type,
        message: message
      });

      if (type === 'success') {
        $timeout(function() {
          clear();
        }, 3000);
      }
    }
  }
})();
