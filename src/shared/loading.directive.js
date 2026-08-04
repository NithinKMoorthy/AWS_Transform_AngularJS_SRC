(function() {
  'use strict';

  angular
    .module('todoApp')
    .directive('loadingIndicator', loadingIndicator);

  function loadingIndicator() {
    return {
      restrict: 'E',
      scope: {
        show: '='
      },
      template: [
        '<div class="loading-container" ng-if="show">',
        '  <div class="loading-spinner"></div>',
        '  <p class="loading-text">Loading...</p>',
        '</div>'
      ].join('\n')
    };
  }
})();
