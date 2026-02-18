from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PetViewSet, PetDetailView

router = DefaultRouter()
router.register(r'', PetViewSet, basename='pet')

urlpatterns = [
    path('', include(router.urls)),
    path('<int:pk>/', PetDetailView.as_view(), name='pet-detail'),
]
