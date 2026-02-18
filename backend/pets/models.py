from django.db import models
from shelters.models import Shelter

class Pet(models.Model):
    SPECIES_CHOICES = [
        ('dog', 'Dog'),
        ('cat', 'Cat'),
        ('bird', 'Bird'),
        ('rabbit', 'Rabbit'),
        ('other', 'Other'),
    ]
    
    GENDER_CHOICES = [
        ('male', 'Male'),
        ('female', 'Female'),
    ]
    
    SIZE_CHOICES = [
        ('small', 'Small'),
        ('medium', 'Medium'),
        ('large', 'Large'),
    ]
    
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('pending', 'Pending'),
        ('adopted', 'Adopted'),
    ]
    
    name = models.CharField(max_length=50)
    species = models.CharField(max_length=20, choices=SPECIES_CHOICES)
    breed = models.CharField(max_length=50, blank=True)
    age = models.IntegerField()
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    size = models.CharField(max_length=10, choices=SIZE_CHOICES)
    color = models.CharField(max_length=30, blank=True)
    description = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    images = models.JSONField(default=list, blank=True)
    shelter = models.ForeignKey(Shelter, on_delete=models.CASCADE, related_name='pets')
    weight = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    is_vaccinated = models.BooleanField(default=False)
    is_neutered = models.BooleanField(default=False)
    special_needs = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'pets'
        indexes = [
            models.Index(fields=['shelter']),
            models.Index(fields=['status']),
            models.Index(fields=['species']),
            models.Index(fields=['breed']),
            models.Index(fields=['age']),
            models.Index(fields=['gender']),
            models.Index(fields=['size']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.species})"
