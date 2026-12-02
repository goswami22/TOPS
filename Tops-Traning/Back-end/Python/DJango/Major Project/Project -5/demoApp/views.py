from django.shortcuts import render
from . models import Contact, User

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
        contacts = Contact.objects.all().order_by('-id')[:3]
        msg = 'Contact save succssfully'
        return render(request, 'contact.html',{'msg':msg, 'contacts':contacts})
    else:
        contacts = Contact.objects.all().order_by('-id')[:3]
        return render(request, 'contact.html', {'contacts': contacts})
    
def signup(request):
    if request.method == 'POST':
        try:
            User.objects.get(email = request.POST['email'])
            msg = 'Email already Registred'
            return render(request, 'signup.html', {'msg':msg})
        except:
            if request.POST['password'] == request.POST['cpassword']:    
                User.objects.create(
                    fname = request.POST['fname'],
                    lname = request.POST['lname'],
                    email = request.POST['email'],
                    phone = request.POST['phone'],
                    address = request.POST['address'],
                    password = request.POST['password']
                )
                msg = 'User Signup Successfully'
                return render(request, 'signup.html', {'msg':msg})
            else:
                msg = 'Password Does not match'
                return render(request, 'signup.html', {'msg':msg})
    else:
        return render(request, 'signup.html')