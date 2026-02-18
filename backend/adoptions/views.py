from rest_framework import status, generics, permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from django.utils import timezone
from drf_spectacular.utils import extend_schema
from .models import AdoptionRequest
from .serializers import AdoptionRequestSerializer, AdoptionRequestCreateSerializer, AdoptionRequestUpdateSerializer
from users.permissions import IsAdopterUser, IsShelterOwnerOrAdmin

class AdoptionRequestViewSet(viewsets.ModelViewSet):
    serializer_class = AdoptionRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['status', 'pet', 'user']
    search_fields = ['user__first_name', 'user__last_name', 'pet__name', 'message']
    ordering_fields = ['request_date', 'decision_date']
    ordering = ['-request_date']
    
    def get_queryset(self):
        user = self.request.user
        
        if user.role == 'admin':
            return AdoptionRequest.objects.all()
        elif user.role == 'shelter':
            try:
                shelter = user.shelter
                return AdoptionRequest.objects.filter(pet__shelter=shelter)
            except:
                return AdoptionRequest.objects.none()
        elif user.role == 'adopter':
            return AdoptionRequest.objects.filter(user=user)
        
        return AdoptionRequest.objects.none()
    
    def get_serializer_class(self):
        if self.action == 'create':
            return AdoptionRequestCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return AdoptionRequestUpdateSerializer
        return AdoptionRequestSerializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        adoption_request = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Adoption request submitted successfully',
            'data': AdoptionRequestSerializer(adoption_request).data
        }, status=status.HTTP_201_CREATED)
    
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        user = request.user
        
        # Check permissions
        if user.role == 'adopter':
            return Response({
                'success': False,
                'message': 'Permission denied'
            }, status=status.HTTP_403_FORBIDDEN)
        
        if user.role == 'shelter':
            try:
                if instance.pet.shelter.user != user:
                    return Response({
                        'success': False,
                        'message': 'Permission denied'
                    }, status=status.HTTP_403_FORBIDDEN)
            except:
                return Response({
                    'success': False,
                    'message': 'Permission denied'
                }, status=status.HTTP_403_FORBIDDEN)
        
        partial = kwargs.pop('partial', False)
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        
        # Set decision date and approved_by if status is changing
        if 'status' in serializer.validated_data:
            serializer.validated_data['decision_date'] = timezone.now()
            if serializer.validated_data['status'] in ['approved', 'rejected']:
                serializer.validated_data['approved_by'] = user
        
        serializer.save()
        
        return Response({
            'success': True,
            'message': 'Adoption request updated successfully',
            'data': AdoptionRequestSerializer(instance).data
        })
    
    @action(detail=False, methods=['get'])
    def my_requests(self, request):
        if request.user.role != 'adopter':
            return Response({
                'success': False,
                'message': 'Access denied'
            }, status=status.HTTP_403_FORBIDDEN)
        
        requests = AdoptionRequest.objects.filter(user=request.user)
        serializer = self.get_serializer(requests, many=True)
        
        return Response({
            'success': True,
            'data': serializer.data
        })
    
    @action(detail=False, methods=['get'])
    def shelter_requests(self, request):
        if request.user.role != 'shelter':
            return Response({
                'success': False,
                'message': 'Access denied'
            }, status=status.HTTP_403_FORBIDDEN)
        
        try:
            shelter = request.user.shelter
            requests = AdoptionRequest.objects.filter(pet__shelter=shelter)
            serializer = self.get_serializer(requests, many=True)
            
            return Response({
                'success': True,
                'data': serializer.data
            })
        except:
            return Response({
                'success': False,
                'message': 'Shelter profile not found'
            }, status=status.HTTP_404_NOT_FOUND)
