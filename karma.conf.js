module.exports = function(config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: [
      'node_modules/angular/angular.js',
      'node_modules/angular-mocks/angular-mocks.js',
      'node_modules/angular-ui-router/release/angular-ui-router.js',
      'src/app.module.js',
      'src/app.routes.js',
      'src/app.run.js',
      'src/shared/notification.service.js',
      'src/shared/loading.directive.js',
      'src/shared/confirm-delete.directive.js',
      'src/todos/todo.service.js',
      'src/todos/todo.filter.js',
      'src/todos/todo.directive.js',
      'src/todos/todo-list.controller.js',
      'src/todos/todo-detail.controller.js',
      'src/todos/todo-form.controller.js',
      'tests/**/*.spec.js'
    ],
    reporters: ['spec'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ['ChromeHeadless'],
    singleRun: false,
    concurrency: Infinity
  });
};
