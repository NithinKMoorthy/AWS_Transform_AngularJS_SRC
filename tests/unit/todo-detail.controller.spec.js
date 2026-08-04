describe('TodoDetailController', function() {
  var $controller, $scope, $rootScope, $q, $state, TodoService, NotificationService;

  var mockTodo = {
    id: 1,
    title: 'Test Todo',
    description: 'A description',
    completed: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z'
  };

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_$controller_, _$rootScope_, _$q_) {
    $controller = _$controller_;
    $rootScope = _$rootScope_;
    $scope = $rootScope.$new();
    $q = _$q_;

    $state = {
      go: jasmine.createSpy('go')
    };

    TodoService = {
      getById: jasmine.createSpy('getById').and.returnValue($q.resolve(angular.copy(mockTodo))),
      toggleComplete: jasmine.createSpy('toggleComplete'),
      remove: jasmine.createSpy('remove')
    };

    NotificationService = {
      success: jasmine.createSpy('success'),
      error: jasmine.createSpy('error')
    };
  }));

  function createController(id) {
    return $controller('TodoDetailController', {
      $scope: $scope,
      $stateParams: { id: id || '1' },
      $state: $state,
      TodoService: TodoService,
      NotificationService: NotificationService
    });
  }

  it('should load todo on initialization', function() {
    createController();
    $scope.$apply();

    expect($scope.todo).toBeDefined();
    expect($scope.todo.title).toBe('Test Todo');
    expect($scope.loading).toBe(false);
  });

  it('should handle load error', function() {
    TodoService.getById.and.returnValue($q.reject({ message: 'Not found' }));
    createController('999');
    $scope.$apply();

    expect($scope.error).toBe('Not found');
    expect(NotificationService.error).toHaveBeenCalledWith('Not found');
  });

  describe('toggleComplete', function() {
    it('should toggle and update todo', function() {
      createController();
      $scope.$apply();

      var toggled = angular.extend({}, mockTodo, { completed: true });
      TodoService.toggleComplete.and.returnValue($q.resolve(toggled));

      $scope.toggleComplete();
      $scope.$apply();

      expect($scope.todo.completed).toBe(true);
      expect(NotificationService.success).toHaveBeenCalled();
    });
  });

  describe('delete', function() {
    beforeEach(function() {
      createController();
      $scope.$apply();
    });

    it('should set confirmingDelete on requestDelete', function() {
      $scope.requestDelete();
      expect($scope.confirmingDelete).toBe(true);
    });

    it('should clear confirmingDelete on cancelDelete', function() {
      $scope.requestDelete();
      $scope.cancelDelete();
      expect($scope.confirmingDelete).toBe(false);
    });

    it('should delete and navigate to list', function() {
      TodoService.remove.and.returnValue($q.resolve());

      $scope.confirmDelete();
      $scope.$apply();

      expect($state.go).toHaveBeenCalledWith('todos');
      expect(NotificationService.success).toHaveBeenCalledWith('Todo deleted');
    });
  });

  it('should navigate back on goBack', function() {
    createController();
    $scope.$apply();
    $scope.goBack();
    expect($state.go).toHaveBeenCalledWith('todos');
  });
});
