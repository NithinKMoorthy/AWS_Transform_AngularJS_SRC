describe('TodoListController', function() {
  var $controller, $scope, $rootScope, $q, TodoService, NotificationService;

  var mockTodos = [
    { id: 1, title: 'Todo 1', description: '', completed: false, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' },
    { id: 2, title: 'Todo 2', description: 'A desc', completed: true, createdAt: '2026-01-02T00:00:00.000Z', updatedAt: '2026-01-02T00:00:00.000Z' },
    { id: 3, title: 'Another item', description: '', completed: false, createdAt: '2026-01-03T00:00:00.000Z', updatedAt: '2026-01-03T00:00:00.000Z' }
  ];

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_$controller_, _$rootScope_, _$q_) {
    $controller = _$controller_;
    $rootScope = _$rootScope_;
    $scope = $rootScope.$new();
    $q = _$q_;

    TodoService = {
      getAll: jasmine.createSpy('getAll').and.returnValue($q.resolve(angular.copy(mockTodos))),
      toggleComplete: jasmine.createSpy('toggleComplete'),
      remove: jasmine.createSpy('remove')
    };

    NotificationService = {
      success: jasmine.createSpy('success'),
      error: jasmine.createSpy('error')
    };
  }));

  function createController() {
    return $controller('TodoListController', {
      $scope: $scope,
      $rootScope: $rootScope,
      TodoService: TodoService,
      NotificationService: NotificationService
    });
  }

  it('should load todos on initialization', function() {
    createController();
    $scope.$apply();

    expect($scope.todos.length).toBe(3);
    expect($scope.loading).toBe(false);
  });

  it('should set loading to true while fetching', function() {
    TodoService.getAll.and.returnValue($q.resolve(mockTodos));
    createController();

    expect($scope.loading).toBe(true);
    $scope.$apply();
    expect($scope.loading).toBe(false);
  });

  it('should handle errors when loading fails', function() {
    TodoService.getAll.and.returnValue($q.reject({ message: 'Connection failed' }));
    createController();
    $scope.$apply();

    expect($scope.error).toBe('Connection failed');
    expect(NotificationService.error).toHaveBeenCalledWith('Connection failed');
  });

  describe('setFilter', function() {
    beforeEach(function() {
      createController();
      $scope.$apply();
    });

    it('should set filter status', function() {
      $scope.setFilter('active');
      expect($scope.filterStatus).toBe('active');
    });

    it('should set filter to completed', function() {
      $scope.setFilter('completed');
      expect($scope.filterStatus).toBe('completed');
    });
  });

  describe('toggleComplete', function() {
    beforeEach(function() {
      createController();
      $scope.$apply();
    });

    it('should toggle todo completion', function() {
      var toggled = angular.extend({}, mockTodos[0], { completed: true });
      TodoService.toggleComplete.and.returnValue($q.resolve(toggled));

      $scope.toggleComplete($scope.todos[0]);
      $scope.$apply();

      expect($scope.todos[0].completed).toBe(true);
      expect(NotificationService.success).toHaveBeenCalled();
    });

    it('should show error on toggle failure', function() {
      TodoService.toggleComplete.and.returnValue($q.reject({ message: 'Failed' }));

      $scope.toggleComplete($scope.todos[0]);
      $scope.$apply();

      expect(NotificationService.error).toHaveBeenCalledWith('Failed');
    });
  });

  describe('delete', function() {
    beforeEach(function() {
      createController();
      $scope.$apply();
    });

    it('should set confirmingDeleteId on requestDelete', function() {
      $scope.requestDelete(1);
      expect($scope.confirmingDeleteId).toBe(1);
    });

    it('should clear confirmingDeleteId on cancelDelete', function() {
      $scope.requestDelete(1);
      $scope.cancelDelete();
      expect($scope.confirmingDeleteId).toBeNull();
    });

    it('should remove todo on confirmDelete', function() {
      TodoService.remove.and.returnValue($q.resolve());

      $scope.confirmDelete(1);
      $scope.$apply();

      expect($scope.todos.length).toBe(2);
      expect($scope.todos.find(function(t) { return t.id === 1; })).toBeUndefined();
      expect(NotificationService.success).toHaveBeenCalledWith('Todo deleted');
    });

    it('should show error on delete failure', function() {
      TodoService.remove.and.returnValue($q.reject({ message: 'Delete failed' }));

      $scope.confirmDelete(1);
      $scope.$apply();

      expect(NotificationService.error).toHaveBeenCalledWith('Delete failed');
    });
  });
});
