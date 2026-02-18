from django.contrib import admin
from .models import Shelter

@admin.register(Shelter)
class ShelterAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'user', 'verified', 'created_at')
    list_filter = ('verified', 'created_at')
    search_fields = ('name', 'email', 'user__name')
    ordering = ('-created_at',)
    readonly_fields = ('created_at', 'updated_at')
