from django import forms
from .models import QuoteRequest


class QuoteRequestForm(forms.ModelForm):
    class Meta:
        model = QuoteRequest
        fields = ["full_name", "company_name", "email", "phone", "requirements"]
        widgets = {
            "full_name": forms.TextInput(attrs={"placeholder": "Your full name"}),
            "company_name": forms.TextInput(attrs={"placeholder": "Company name"}),
            "email": forms.EmailInput(attrs={"placeholder": "name@company.com"}),
            "phone": forms.TextInput(attrs={"placeholder": "Phone number (optional)"}),
            "requirements": forms.Textarea(
                attrs={
                    "placeholder": "Tell us the leaflet size, fold type, quantity, paper preference and delivery date.",
                    "rows": 5,
                }
            ),
        }