describe('TodoService', function() {
  var TodoService, $httpBackend, $rootScope;
  var API_URL = 'http://localhost:3001/todos';

  var mockTodos = [
    { id: 1, title: 'Test 1', description: 'Desc 1', completed: false, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' },
    { id: 2, title: 'Test 2', description: 'Desc 2', completed: true, createdAt: '2026-01-02T00:00:00.000Z', updatedAt: '2026-01-02T00:00:00.000Z' }
  ];

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_TodoService_, _$httpBackend_, _$rootScope_) {
    TodoService = _TodoService_;
    $httpBackend = _$httpBackend_;
    $rootScope = _$rootScope_;
  }));

  afterEach(function() {
    $httpBackend.verifyNoOutstandingExpectation();
    $httpBackend.verifyNoOutstandingRequest();
  });

  describe('getAll', function() {
    it('should return all todos', function() {
      $httpBackend.expectGET(API_URL).respond(200, mockTodos);

      var result;
      TodoService.getAll().then(function(data) {
        result = data;
      });

      $httpBackend.flush();
      expect(result.length).toBe(2);
      expect(result[0].title).toBe('Test 1');
    });

    it('should handle server errors', function() {
      $httpBackend.expectGET(API_URL).respond(500, { message: 'Server error' });

      var error;
      TodoService.getAll().catch(function(err) {
        error = err;
      });

      $httpBackend.flush();
      expect(error).toBeDefined();
      expect(error.message).toBe('Server error');
    });

    it('should handle connection errors', function() {
      $httpBackend.expectGET(API_URL).respond(0, '');

      var error;
      TodoService.getAll().catch(function(err) {
        error = err;
      });

      $httpBackend.flush();
      expect(error.message).toBe('Unable to connect to the server');
    });
  });

  describe('getById', function() {
    it('should return a single todo', function() {
      $httpBackend.expectGET(API_URL + '/1').respond(200, mockTodos[0]);

      var result;
      TodoService.getById(1).then(function(data) {
        result = data;
      });

      $httpBackend.flush();
      expect(result.title).toBe('Test 1');
    });

    it('should handle 404 errors', function() {
      $httpBackend.expectGET(API_URL + '/999').respond(404, {});

      var error;
      TodoService.getById(999).catch(function(err) {
        error = err;
      });

      $httpBackend.flush();
      expect(error.message).toBe('Todo not found');
    });
  });

  describe('create', function() {
    it('should create a new todo', function() {
      var newTodo = { title: 'New', description: 'Desc' };
      $httpBackend.expectPOST(API_URL).respond(201, angular.extend({}, newTodo, { id: 3, completed: false }));
      $httpBackend.expectGET(API_URL).respond(200, mockTodos);

      var result;
      TodoService.create(newTodo).then(function(data) {
        result = data;
      });

      $httpBackend.flush();
      expect(result.id).toBe(3);
      expect(result.completed).toBe(false);
    });
  });

  describe('update', function() {
    it('should update an existing todo', function() {
      var updated = angular.extend({}, mockTodos[0], { title: 'Updated' });
      $httpBackend.expectPUT(API_URL + '/1').respond(200, updated);
      $httpBackend.expectGET(API_URL).respond(200, mockTodos);

      var result;
      TodoService.update(1, updated).then(function(data) {
        result = data;
      });

      $httpBackend.flush();
      expect(result.title).toBe('Updated');
    });
  });

  describe('remove', function() {
    it('should delete a todo', function() {
      $httpBackend.expectDELETE(API_URL + '/1').respond(200, {});
      $httpBackend.expectGET(API_URL).respond(200, [mockTodos[1]]);

      var resolved = false;
      TodoService.remove(1).then(function() {
        resolved = true;
      });

      $httpBackend.flush();
      expect(resolved).toBe(true);
    });
  });

  describe('toggleComplete', function() {
    it('should toggle completion status', function() {
      var toggled = angular.extend({}, mockTodos[0], { completed: true });
      $httpBackend.expectPATCH(API_URL + '/1').respond(200, toggled);
      $httpBackend.expectGET(API_URL).respond(200, mockTodos);

      var result;
      TodoService.toggleComplete(mockTodos[0]).then(function(data) {
        result = data;
      });

      $httpBackend.flush();
      expect(result.completed).toBe(true);
    });
  });
});
