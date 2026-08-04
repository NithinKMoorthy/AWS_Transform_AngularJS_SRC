(function() {
  'use strict';

  angular
    .module('todoApp')
    .run(appRun);

  appRun.$inject = ['$rootScope'];

  function appRun($rootScope) {
    $rootScope.activeCount = undefined;

    $rootScope.$on('todos:updated', function(event, data) {
      if (data && typeof data.activeCount === 'number') {
        $rootScope.activeCount = data.activeCount;
      }
    });
  }
})();
