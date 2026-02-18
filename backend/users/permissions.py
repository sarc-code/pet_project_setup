from rest_framework import permissions

class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.role == 'admin'

class IsShelterUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.role == 'shelter'

class IsAdopterUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.role == 'adopter'

class IsOwnerOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.user == request.user or request.user.role == 'admin'

class IsShelterOwnerOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return (hasattr(obj, 'shelter') and obj.shelter.user == request.user) or request.user.role == 'admin'
