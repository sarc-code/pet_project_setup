from rest_framework import serializers
from .models import Pet

class PetSerializer(serializers.ModelSerializer):
    shelter_name = serializers.CharField(source='shelter.name', read_only=True)
    shelter_verified = serializers.BooleanField(source='shelter.verified', read_only=True)
    
    class Meta:
        model = Pet
        fields = '__all__'
        read_only_fields = ('shelter', 'created_at', 'updated_at')

class PetDetailSerializer(serializers.ModelSerializer):
    shelter = serializers.SerializerMethodField()
    
    class Meta:
        model = Pet
        fields = '__all__'
    
    def get_shelter(self, obj):
        return {
            'id': obj.shelter.id,
            'name': obj.shelter.name,
            'email': obj.shelter.email,
            'phone': obj.shelter.phone,
            'address': obj.shelter.address,
            'verified': obj.shelter.verified
        }

class PetCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pet
        fields = ('name', 'species', 'breed', 'age', 'gender', 'size', 'color', 'description', 'weight', 'is_vaccinated', 'is_neutered', 'special_needs')
    
    def create(self, validated_data):
        user = self.context['request'].user
        try:
            shelter = user.shelter
        except Shelter.DoesNotExist:
            raise serializers.ValidationError("Shelter profile required to add pets")
        
        validated_data['shelter'] = shelter
        return super().create(validated_data)

class PetUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pet
        fields = ('name', 'species', 'breed', 'age', 'gender', 'size', 'color', 'description', 'status', 'weight', 'is_vaccinated', 'is_neutered', 'special_needs')
