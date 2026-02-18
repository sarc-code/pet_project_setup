from django.contrib import admin
from .models import Pet

@admin.register(Pet)
class PetAdmin(admin.ModelAdmin):
    list_display = ('name', 'species', 'breed', 'age', 'gender', 'size', 'status', 'shelter', 'created_at')
    list_filter = ('species', 'gender', 'size', 'status', 'created_at')
    search_fields = ('name', 'breed', 'description')
    ordering = ('-created_at',)
    readonly_fields = ('created_at', 'updated_at')
