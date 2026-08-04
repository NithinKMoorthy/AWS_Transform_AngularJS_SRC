describe('Todo Workflow Integration', function() {
  var $httpBackend, $rootScope, $state, $controller, $scope;
  var API_URL = 'http://localhost:3001/todos';

  var mockTodos = [
    { id: 1, title: 'First Todo', description: 'Desc 1', completed: false, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' },
    { id: 2, title: 'Second Todo', description: '', completed: true, createdAt: '2026-01-02T00:00:00.000Z', updatedAt: '2026-01-02T00:00:00.000Z' },
    { id: 3, title: 'Third Todo', description: 'Desc 3', completed: false, createdAt: '2026-01-03T00:00:00.000Z', updatedAt: '2026-01-03T00:00:00.000Z' }
  ];

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_$httpBackend_, _$rootScope_, _$state_, _$controller_) {
    $httpBackend = _$httpBackend_;
    $rootScope = _$rootScope_;
    $state = _$state_;
    $controller = _$controller_;
  }));

  afterEach(function() {
    $httpBackend.verifyNoOutstandingExpectation();
    $httpBackend.verifyNoOutstandingRequest();
  });

  describe('List and filter workflow', function() {
    var $scope;

    beforeEach(function() {
      $scope = $rootScope.$new();
      $httpBackend.expectGET(API_URL).respond(200, mockTodos);

      $controller('TodoListController', {
        $scope: $scope,
        $rootScope: $rootScope
      });

      $httpBackend.flush();
    });

    it('should load todos and broadcast active count', function() {
      expect($scope.todos.length).toBe(3);
      expect($rootScope.activeCount).toBe(2);
    });

    it('should toggle a todo and update active count', function() {
      var toggled = angular.extend({}, mockTodos[0], { completed: true });
      $httpBackend.expectPATCH(API_URL + '/1').respond(200, toggled);
      $httpBackend.expectGET(API_URL).respond(200, [toggled, mockTodos[1], mockTodos[2]]);

      $scope.toggleComplete($scope.todos[0]);
      $httpBackend.flush();

      expect($scope.todos[0].completed).toBe(true);
    });

    it('should delete a todo after confirmation', function() {
      $httpBackend.expectDELETE(API_URL + '/1').respond(200, {});
      $httpBackend.expectGET(API_URL).respond(200, [mockTodos[1], mockTodos[2]]);

      $scope.requestDelete(1);
      expect($scope.confirmingDeleteId).toBe(1);

      $scope.confirmDelete(1);
      $httpBackend.flush();

      expect($scope.todos.length).toBe(2);
      expect($scope.confirmingDeleteId).toBeNull();
    });
  });

  describe('Create todo workflow', function() {
    var $scope;

    beforeEach(function() {
      $scope = $rootScope.$new();
      $scope.todoForm = { $invalid: false };

      $controller('TodoFormController', {
        $scope: $scope,
        $stateParams: {},
        $state: { go: jasmine.createSpy('go') }
      });
    });

    it('should create a new todo', function() {
      $scope.todo.title = 'Brand New Todo';
      $scope.todo.description = 'A description';

      $httpBackend.expectPOST(API_URL).respond(201, { id: 4, title: 'Brand New Todo', completed: false });
      $httpBackend.expectGET(API_URL).respond(200, mockTodos);

      $scope.submitForm();
      $httpBackend.flush();

      expect($scope.submitting).toBe(false);
    });
  });

  describe('rootScope event communication', function() {
    it('should update activeCount on todos:updated event', function() {
      $rootScope.$broadcast('todos:updated', { activeCount: 5 });
      expect($rootScope.activeCount).toBe(5);
    });

    it('should not update activeCount without data', function() {
      $rootScope.activeCount = 3;
      $rootScope.$broadcast('todos:updated', {});
      expect($rootScope.activeCount).toBe(3);
    });
  });
});
