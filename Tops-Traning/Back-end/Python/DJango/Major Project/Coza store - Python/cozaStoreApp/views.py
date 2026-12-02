from django.shortcuts import render
from . models import Contact
# Create your views here.

def index(request):
    return render(request, 'index.html')

def contact(request):
    if request.method == 'POST':
        Contact.objects.create(
            name = request.POST['name'],
            email = request.POST['email'],
            message = request.POST['message']
        )
        msg = 'contact saved successfully'
        return render(request, 'contact.html', {'msg':msg})
    else:
        return render(request, 'contact.html')