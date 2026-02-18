from django.contrib import admin
from .models import AdoptionRequest

@admin.register(AdoptionRequest)
class AdoptionRequestAdmin(admin.ModelAdmin):
    list_display = ('user', 'pet', 'status', 'request_date', 'decision_date', 'approved_by')
    list_filter = ('status', 'request_date', 'decision_date')
    search_fields = ('user__name', 'pet__name', 'message')
    ordering = ('-request_date',)
    readonly_fields = ('request_date',)
