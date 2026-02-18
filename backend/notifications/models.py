from django.db import models
from django.core.validators import MinLengthValidator
from users.models import User

class Notification(models.Model):
    TYPE_CHOICES = [
        ('adoption_request', 'Adoption Request'),
        ('adoption_status', 'Adoption Status'),
        ('shelter_verification', 'Shelter Verification'),
        ('system', 'System'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=100)
    message = models.TextField(validators=[MinLengthValidator(2)])
    type = models.CharField(max_length=30, choices=TYPE_CHOICES)
    is_read = models.BooleanField(default=False)
    related_id = models.UUIDField(blank=True, null=True)
    action_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'notifications'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['is_read']),
            models.Index(fields=['type']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.user.name}"
