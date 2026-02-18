from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Shelter
from .serializers import ShelterSerializer, ShelterDetailSerializer, ShelterUpdateSerializer
from users.permissions import IsAdminUser, IsShelterUser

class ShelterListView(generics.ListAPIView):
    queryset = Shelter.objects.all()
    serializer_class = ShelterSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['verified']
    search_fields = ['name', 'description']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']

class ShelterDetailView(generics.RetrieveAPIView):
    queryset = Shelter.objects.all()
    serializer_class = ShelterDetailSerializer
    permission_classes = [permissions.AllowAny]

class ShelterProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ShelterDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        try:
            return self.request.user.shelter
        except Shelter.DoesNotExist:
            return Response({
                'success': False,
                'message': 'Shelter profile not found'
            }, status=status.HTTP_404_NOT_FOUND)
    
    def get_serializer_class(self):
        if self.request.method in ['PATCH', 'PUT']:
            return ShelterUpdateSerializer
        return ShelterDetailSerializer
    
    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        
        serializer = ShelterUpdateSerializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        
        return Response({
            'success': True,
            'message': 'Shelter profile updated successfully',
            'data': ShelterDetailSerializer(instance).data
        })

@api_view(['POST'])
@permission_classes([IsAdminUser])
def verify_shelter(request, pk):
    try:
        shelter = Shelter.objects.get(pk=pk)
        shelter.verified = True
        shelter.save()
        
        return Response({
            'success': True,
            'message': 'Shelter verified successfully',
            'data': ShelterDetailSerializer(shelter).data
        })
    except Shelter.DoesNotExist:
        return Response({
            'success': False,
            'message': 'Shelter not found'
        }, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def shelter_stats(request):
    user = request.user
    
    if user.role == 'shelter':
        try:
            shelter = user.shelter
            from pets.models import Pet
            from adoptions.models import AdoptionRequest
            
            stats = {
                'total_pets': Pet.objects.filter(shelter=shelter).count(),
                'available_pets': Pet.objects.filter(shelter=shelter, status='available').count(),
                'pending_requests': AdoptionRequest.objects.filter(pet__shelter=shelter, status='pending').count(),
                'approved_requests': AdoptionRequest.objects.filter(pet__shelter=shelter, status='approved').count(),
            }
            
            return Response({
                'success': True,
                'data': stats
            })
        except Shelter.DoesNotExist:
            return Response({
                'success': False,
                'message': 'Shelter profile not found'
            }, status=status.HTTP_404_NOT_FOUND)
    
    return Response({
        'success': False,
        'message': 'Access denied'
    }, status=status.HTTP_403_FORBIDDEN)
