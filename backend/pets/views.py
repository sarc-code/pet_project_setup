from rest_framework import status, generics, permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from django.db.models import Q
from .models import Pet
from .serializers import PetSerializer, PetDetailSerializer, PetCreateSerializer, PetUpdateSerializer
from users.permissions import IsShelterUser, IsShelterOwnerOrAdmin

class PetViewSet(viewsets.ModelViewSet):
    queryset = Pet.objects.all()
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['species', 'breed', 'age', 'gender', 'size', 'color', 'status', 'shelter']
    search_fields = ['name', 'breed', 'description']
    ordering_fields = ['name', 'created_at', 'age']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.action == 'create':
            return PetCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return PetUpdateSerializer
        elif self.action == 'retrieve':
            return PetDetailSerializer
        return PetSerializer
    
    def get_queryset(self):
        queryset = Pet.objects.all()
        
        # Filter by status for public access
        if not self.request.user.is_authenticated or self.request.user.role == 'adopter':
            queryset = queryset.filter(status='available')
        
        # Search functionality
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(breed__icontains=search) |
                Q(description__icontains=search)
            )
        
        return queryset
    
    def perform_create(self, serializer):
        user = self.request.user
        if user.role != 'shelter':
            raise permissions.PermissionDenied("Only shelter users can add pets")
        
        try:
            shelter = user.shelter
        except Exception:
            raise serializers.ValidationError("Shelter profile required to add pets")
        
        serializer.save(shelter=shelter)
    
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Check if user owns this pet's shelter
        if not (request.user.role == 'admin' or 
                (hasattr(request.user, 'shelter') and instance.shelter.user == request.user)):
            return Response({
                'success': False,
                'message': 'Permission denied'
            }, status=status.HTTP_403_FORBIDDEN)
        
        partial = kwargs.pop('partial', False)
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        
        return Response({
            'success': True,
            'message': 'Pet updated successfully',
            'data': PetDetailSerializer(instance).data
        })
    
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Check if user owns this pet's shelter
        if not (request.user.role == 'admin' or 
                (hasattr(request.user, 'shelter') and instance.shelter.user == request.user)):
            return Response({
                'success': False,
                'message': 'Permission denied'
            }, status=status.HTTP_403_FORBIDDEN)
        
        instance.delete()
        
        return Response({
            'success': True,
            'message': 'Pet deleted successfully'
        })
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_pets = Pet.objects.filter(status='available').order_by('-created_at')[:6]
        serializer = self.get_serializer(featured_pets, many=True)
        
        return Response({
            'success': True,
            'data': serializer.data
        })

class PetDetailView(generics.RetrieveAPIView):
    queryset = Pet.objects.all()
    serializer_class = PetDetailSerializer
    permission_classes = [permissions.AllowAny]
