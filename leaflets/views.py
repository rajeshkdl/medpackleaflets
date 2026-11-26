from django.shortcuts import redirect, render

from .forms import QuoteRequestForm


def home(request):
    form = QuoteRequestForm(request.POST or None)

    if request.method == "POST" and form.is_valid():
        form.save()
        return redirect("/?sent=1#contact")

    return render(
        request,
        "home.html",
        {
            "form": form,
            "submitted": request.GET.get("sent") == "1",
        },
    )