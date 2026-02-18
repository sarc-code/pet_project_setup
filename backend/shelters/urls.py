from django.urls import path
from .views import ShelterListView, ShelterDetailView, ShelterProfileView, verify_shelter, shelter_stats

urlpatterns = [
    path('', ShelterListView.as_view(), name='shelter-list'),
    path('<int:pk>/', ShelterDetailView.as_view(), name='shelter-detail'),
    path('profile/', ShelterProfileView.as_view(), name='shelter-profile'),
    path('<int:pk>/verify/', verify_shelter, name='verify-shelter'),
    path('stats/', shelter_stats, name='shelter-stats'),
]
