from rest_framework import serializers
from .models import AdoptionRequest

class AdoptionRequestSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    pet_name = serializers.CharField(source='pet.name', read_only=True)
    pet_species = serializers.CharField(source='pet.species', read_only=True)
    pet_breed = serializers.CharField(source='pet.breed', read_only=True)
    shelter_name = serializers.CharField(source='pet.shelter.name', read_only=True)
    
    class Meta:
        model = AdoptionRequest
        fields = '__all__'
        read_only_fields = ('user', 'status', 'request_date', 'decision_date', 'rejection_reason', 'approved_by')

class AdoptionRequestCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdoptionRequest
        fields = ('pet', 'message')
    
    def validate(self, attrs):
        user = self.context['request'].user
        pet = attrs['pet']
        
        if user.role != 'adopter':
            raise serializers.ValidationError("Only adopters can submit adoption requests")
        
        if pet.status != 'available':
            raise serializers.ValidationError("This pet is not available for adoption")
        
        # Check if user already requested this pet
        if AdoptionRequest.objects.filter(user=user, pet=pet).exists():
            raise serializers.ValidationError("You have already submitted a request for this pet")
        
        return attrs
    
    def create(self, validated_data):
        user = self.context['request'].user
        validated_data['user'] = user
        return super().create(validated_data)

class AdoptionRequestUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdoptionRequest
        fields = ('status', 'rejection_reason')
    
    def validate(self, attrs):
        status = attrs.get('status')
        rejection_reason = attrs.get('rejection_reason')
        
        if status == 'rejected' and not rejection_reason:
            raise serializers.ValidationError("Rejection reason is required when rejecting a request")
        
        return attrs
