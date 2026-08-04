(function() {
  'use strict';

  angular
    .module('todoApp')
    .directive('confirmDelete', confirmDelete);

  function confirmDelete() {
    return {
      restrict: 'E',
      scope: {
        onConfirm: '&',
        onCancel: '&'
      },
      template: [
        '<span class="confirm-delete-container">',
        '  <span class="confirm-text">Are you sure?</span>',
        '  <button ng-click="onConfirm()" class="btn btn-small btn-danger">Yes</button>',
        '  <button ng-click="onCancel()" class="btn btn-small btn-secondary">No</button>',
        '</span>'
      ].join('\n')
    };
  }
})();
