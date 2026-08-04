describe('TodoFormController', function() {
  var $controller, $scope, $rootScope, $q, $state, TodoService, NotificationService;

  var mockTodo = {
    id: 1,
    title: 'Existing Todo',
    description: 'Some description',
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
      create: jasmine.createSpy('create'),
      update: jasmine.createSpy('update')
    };

    NotificationService = {
      success: jasmine.createSpy('success'),
      error: jasmine.createSpy('error')
    };
  }));

  function createController(stateParams) {
    $scope.todoForm = {
      $invalid: false,
      title: { $touched: false, $error: {} }
    };
    return $controller('TodoFormController', {
      $scope: $scope,
      $stateParams: stateParams || {},
      $state: $state,
      TodoService: TodoService,
      NotificationService: NotificationService
    });
  }

  describe('create mode', function() {
    beforeEach(function() {
      createController({});
    });

    it('should set isEditing to false', function() {
      expect($scope.isEditing).toBe(false);
      expect($scope.pageTitle).toBe('Create Todo');
    });

    it('should initialize empty todo', function() {
      expect($scope.todo.title).toBe('');
      expect($scope.todo.description).toBe('');
    });

    it('should create todo on submit', function() {
      TodoService.create.and.returnValue($q.resolve({ id: 5, title: 'New' }));
      $scope.todo.title = 'New';

      $scope.submitForm();
      $scope.$apply();

      expect(TodoService.create).toHaveBeenCalled();
      expect(NotificationService.success).toHaveBeenCalledWith('Todo created');
      expect($state.go).toHaveBeenCalledWith('todos');
    });

    it('should not submit if form is invalid', function() {
      $scope.todoForm.$invalid = true;
      $scope.submitForm();

      expect(TodoService.create).not.toHaveBeenCalled();
    });

    it('should handle create error', function() {
      TodoService.create.and.returnValue($q.reject({ message: 'Create failed' }));
      $scope.todo.title = 'New';

      $scope.submitForm();
      $scope.$apply();

      expect($scope.error).toBe('Create failed');
      expect(NotificationService.error).toHaveBeenCalledWith('Create failed');
      expect($scope.submitting).toBe(false);
    });
  });

  describe('edit mode', function() {
    beforeEach(function() {
      createController({ id: '1' });
      $scope.$apply();
    });

    it('should set isEditing to true', function() {
      expect($scope.isEditing).toBe(true);
      expect($scope.pageTitle).toBe('Edit Todo');
    });

    it('should load existing todo', function() {
      expect($scope.todo.title).toBe('Existing Todo');
      expect($scope.todo.description).toBe('Some description');
    });

    it('should update todo on submit', function() {
      TodoService.update.and.returnValue($q.resolve(mockTodo));
      $scope.todo.title = 'Updated Title';

      $scope.submitForm();
      $scope.$apply();

      expect(TodoService.update).toHaveBeenCalledWith(1, jasmine.objectContaining({ title: 'Updated Title' }));
      expect(NotificationService.success).toHaveBeenCalledWith('Todo updated');
      expect($state.go).toHaveBeenCalledWith('todos');
    });

    it('should handle load error in edit mode', function() {
      TodoService.getById.and.returnValue($q.reject({ message: 'Not found' }));
      createController({ id: '999' });
      $scope.$apply();

      expect($scope.error).toBe('Not found');
    });
  });

  describe('cancel', function() {
    it('should navigate back to todos', function() {
      createController({});
      $scope.cancel();
      expect($state.go).toHaveBeenCalledWith('todos');
    });
  });
});
