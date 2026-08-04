describe('todoFilter', function() {
  var todoFilter;

  var mockTodos = [
    { id: 1, title: 'Buy groceries', completed: false },
    { id: 2, title: 'Write tests', completed: true },
    { id: 3, title: 'Buy flowers', completed: false },
    { id: 4, title: 'Deploy app', completed: true }
  ];

  beforeEach(module('todoApp'));

  beforeEach(inject(function($filter) {
    todoFilter = $filter('todoFilter');
  }));

  describe('status filtering', function() {
    it('should return all todos when status is "all"', function() {
      var result = todoFilter(mockTodos, 'all', '');
      expect(result.length).toBe(4);
    });

    it('should return only active todos', function() {
      var result = todoFilter(mockTodos, 'active', '');
      expect(result.length).toBe(2);
      result.forEach(function(t) {
        expect(t.completed).toBe(false);
      });
    });

    it('should return only completed todos', function() {
      var result = todoFilter(mockTodos, 'completed', '');
      expect(result.length).toBe(2);
      result.forEach(function(t) {
        expect(t.completed).toBe(true);
      });
    });
  });

  describe('search filtering', function() {
    it('should filter by search text', function() {
      var result = todoFilter(mockTodos, 'all', 'buy');
      expect(result.length).toBe(2);
      expect(result[0].title).toBe('Buy groceries');
      expect(result[1].title).toBe('Buy flowers');
    });

    it('should be case insensitive', function() {
      var result = todoFilter(mockTodos, 'all', 'BUY');
      expect(result.length).toBe(2);
    });

    it('should ignore whitespace in search', function() {
      var result = todoFilter(mockTodos, 'all', '  buy  ');
      expect(result.length).toBe(2);
    });

    it('should return all when search is empty', function() {
      var result = todoFilter(mockTodos, 'all', '');
      expect(result.length).toBe(4);
    });
  });

  describe('combined filtering', function() {
    it('should filter by both status and search', function() {
      var result = todoFilter(mockTodos, 'active', 'buy');
      expect(result.length).toBe(2);
      expect(result[0].title).toBe('Buy groceries');
    });

    it('should return empty when no match', function() {
      var result = todoFilter(mockTodos, 'completed', 'buy');
      expect(result.length).toBe(0);
    });
  });

  describe('edge cases', function() {
    it('should return empty array for non-array input', function() {
      expect(todoFilter(null, 'all', '')).toEqual([]);
      expect(todoFilter(undefined, 'all', '')).toEqual([]);
      expect(todoFilter('string', 'all', '')).toEqual([]);
    });

    it('should return empty array for empty todos', function() {
      expect(todoFilter([], 'all', '').length).toBe(0);
    });
  });
});
