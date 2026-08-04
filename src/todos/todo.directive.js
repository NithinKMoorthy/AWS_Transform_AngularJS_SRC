(function() {
  'use strict';

  angular
    .module('todoApp')
    .directive('todoStatus', todoStatus);

  function todoStatus() {
    return {
      restrict: 'E',
      scope: {
        completed: '=',
        createdAt: '=',
        updatedAt: '='
      },
      template: [
        '<div class="todo-status">',
        '  <span class="status-badge" ng-class="{\'badge-completed\': completed, \'badge-active\': !completed}">',
        '    {{ completed ? "Completed" : "Active" }}',
        '  </span>',
        '  <span class="status-date">',
        '    Created: {{ createdAt | date:"medium" }}',
        '  </span>',
        '  <span class="status-date" ng-if="updatedAt !== createdAt">',
        '    Updated: {{ updatedAt | date:"medium" }}',
        '  </span>',
        '</div>'
      ].join('\n')
    };
  }
})();
