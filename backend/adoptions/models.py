from django.db import models
from django.core.validators import MinLengthValidator
from users.models import User
from pets.models import Pet

class AdoptionRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='adoption_requests')
    pet = models.ForeignKey(Pet, on_delete=models.CASCADE, related_name='adoption_requests')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    message = models.TextField(blank=True, validators=[MinLengthValidator(10)])
    request_date = models.DateTimeField(auto_now_add=True)
    decision_date = models.DateTimeField(blank=True, null=True)
    rejection_reason = models.TextField(blank=True)
    approved_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='approved_requests')
    
    class Meta:
        db_table = 'adoption_requests'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['pet']),
            models.Index(fields=['status']),
            models.Index(fields=['request_date']),
        ]
        unique_together = [['user', 'pet']]
    
    def __str__(self):
        return f"{self.user.name} - {self.pet.name} ({self.status})"
