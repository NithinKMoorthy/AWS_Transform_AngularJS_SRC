describe('todoStatus directive', function() {
  var $compile, $rootScope, $scope;

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_$compile_, _$rootScope_) {
    $compile = _$compile_;
    $rootScope = _$rootScope_;
    $scope = $rootScope.$new();
  }));

  function compileDirective(completed, createdAt, updatedAt) {
    $scope.completed = completed;
    $scope.createdAt = createdAt;
    $scope.updatedAt = updatedAt;

    var element = $compile(
      '<todo-status completed="completed" created-at="createdAt" updated-at="updatedAt"></todo-status>'
    )($scope);
    $scope.$digest();
    return element;
  }

  it('should display "Completed" for completed todos', function() {
    var element = compileDirective(true, '2026-01-01T00:00:00.000Z', '2026-01-02T00:00:00.000Z');
    var badge = element.find('.status-badge');
    expect(badge.text().trim()).toBe('Completed');
    expect(badge.hasClass('badge-completed')).toBe(true);
  });

  it('should display "Active" for active todos', function() {
    var element = compileDirective(false, '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z');
    var badge = element.find('.status-badge');
    expect(badge.text().trim()).toBe('Active');
    expect(badge.hasClass('badge-active')).toBe(true);
  });

  it('should show updated date when different from created', function() {
    var element = compileDirective(true, '2026-01-01T00:00:00.000Z', '2026-01-05T00:00:00.000Z');
    var dates = element.find('.status-date');
    expect(dates.length).toBe(2);
  });

  it('should hide updated date when same as created', function() {
    var element = compileDirective(false, '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z');
    var dates = element.find('.status-date');
    expect(dates.length).toBe(1);
  });
});

describe('loadingIndicator directive', function() {
  var $compile, $rootScope, $scope;

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_$compile_, _$rootScope_) {
    $compile = _$compile_;
    $rootScope = _$rootScope_;
    $scope = $rootScope.$new();
  }));

  it('should show loading when show is true', function() {
    $scope.isLoading = true;
    var element = $compile('<loading-indicator show="isLoading"></loading-indicator>')($scope);
    $scope.$digest();

    expect(element.find('.loading-container').length).toBe(1);
    expect(element.find('.loading-spinner').length).toBe(1);
  });

  it('should hide loading when show is false', function() {
    $scope.isLoading = false;
    var element = $compile('<loading-indicator show="isLoading"></loading-indicator>')($scope);
    $scope.$digest();

    expect(element.find('.loading-container').length).toBe(0);
  });
});

describe('confirmDelete directive', function() {
  var $compile, $rootScope, $scope;

  beforeEach(module('todoApp'));

  beforeEach(inject(function(_$compile_, _$rootScope_) {
    $compile = _$compile_;
    $rootScope = _$rootScope_;
    $scope = $rootScope.$new();
  }));

  it('should call onConfirm when Yes is clicked', function() {
    $scope.doConfirm = jasmine.createSpy('doConfirm');
    $scope.doCancel = jasmine.createSpy('doCancel');

    var element = $compile(
      '<confirm-delete on-confirm="doConfirm()" on-cancel="doCancel()"></confirm-delete>'
    )($scope);
    $scope.$digest();

    element.find('.btn-danger').triggerHandler('click');
    expect($scope.doConfirm).toHaveBeenCalled();
  });

  it('should call onCancel when No is clicked', function() {
    $scope.doConfirm = jasmine.createSpy('doConfirm');
    $scope.doCancel = jasmine.createSpy('doCancel');

    var element = $compile(
      '<confirm-delete on-confirm="doConfirm()" on-cancel="doCancel()"></confirm-delete>'
    )($scope);
    $scope.$digest();

    element.find('.btn-secondary').triggerHandler('click');
    expect($scope.doCancel).toHaveBeenCalled();
  });

  it('should display confirmation text', function() {
    $scope.doConfirm = function() {};
    $scope.doCancel = function() {};

    var element = $compile(
      '<confirm-delete on-confirm="doConfirm()" on-cancel="doCancel()"></confirm-delete>'
    )($scope);
    $scope.$digest();

    expect(element.find('.confirm-text').text()).toBe('Are you sure?');
  });
});
