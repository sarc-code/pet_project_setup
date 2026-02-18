from django.db import models
from django.core.validators import URLValidator
from users.models import User

class Shelter(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='shelter')
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    description = models.TextField(blank=True)
    website = models.URLField(blank=True)
    logo = models.ImageField(upload_to='shelter_logos/', blank=True, null=True)
    verified = models.BooleanField(default=False)
    license_number = models.CharField(max_length=50, blank=True)
    established_year = models.IntegerField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'shelters'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['verified']),
            models.Index(fields=['email']),
        ]
    
    def __str__(self):
        return self.name
