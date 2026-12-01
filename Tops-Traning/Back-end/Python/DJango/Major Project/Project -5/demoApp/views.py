from django.shortcuts import render
from . models import Contact

# Create your views here.
def index(request): 
    return render(request, 'index.html')

def contact(request):
    if request.method == 'POST':
        Contact.objects.create(
            fname = request.POST['fname'],
            lname = request.POST['lname'],
            email = request.POST['email'],
            message = request.POST['message'],
        )
        msg = 'Contact save succssfully'
        return render(request, 'contact.html',{'msg':msg})
    else:
        return render(request, 'contact.html')
    