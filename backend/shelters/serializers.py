from rest_framework import serializers
from .models import Shelter

class ShelterSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Shelter
        fields = '__all__'
        read_only_fields = ('user', 'verified', 'created_at', 'updated_at')

class ShelterDetailSerializer(serializers.ModelSerializer):
    user = serializers.SerializerMethodField()
    
    class Meta:
        model = Shelter
        fields = '__all__'
    
    def get_user(self, obj):
        return {
            'name': obj.user.name,
            'email': obj.user.email,
            'phone': obj.user.phone,
            'address': obj.user.address
        }

class ShelterUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Shelter
        fields = ('name', 'email', 'phone', 'address', 'description', 'website', 'license_number', 'established_year')
