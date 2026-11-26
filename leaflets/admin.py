from django.contrib import admin
from .models import QuoteRequest


@admin.register(QuoteRequest)
class QuoteRequestAdmin(admin.ModelAdmin):
    list_display = ("full_name", "company_name", "email", "created_at")
    search_fields = ("full_name", "company_name", "email")
    list_filter = ("created_at",)