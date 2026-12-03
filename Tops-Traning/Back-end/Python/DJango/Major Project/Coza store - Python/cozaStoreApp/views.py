from django.shortcuts import render
from . models import Contact, User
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
    
    
def signup(request):
    if request.method == 'POST':
        try:
            user = User.objects.get(email=request.POST['email'])
            msg = 'Email Already Registered'
            return render(request, 'signup.html',{'msg':msg})
        except:
            if request.POST['password'] == request.POST['cpassword']:  
                User.objects.create(
                    fname = request.POST['fname'],
                    lname = request.POST['lname'],
                    email = request.POST['email'],
                    phone = request.POST['phone'],
                    address = request.POST['address'],
                    password = request.POST['password'],   
                )
                msg = 'User Signup successfully'
                return render(request, 'signup.html',{'msg':msg})
            else:
                msg = 'Password and Confirm Password Doesnot Match'
                return render(request, 'signup.html', {'msg':msg})
    else:
        return render(request, 'signup.html')
    
    
def login(request):
    if request.method == 'POST':
        try:
            user= User.objects.get(email = request.POST['email'])
            if user.password == request.POST['password']:
                request.session['email'] = user.email
                request.session['fname'] = user.fname
                return render(request, 'index.html')
            else:
                msg = 'Password Incorrect'
                return render(request, 'login.html', {'msg':msg})
        except:
            msg = 'Email Not Registred'
            return render(request, 'login.html', {'msg':msg})

    else:
        return render(request, 'login.html')
    
def logout(request):
    try:
        del request.session['email']
        del request.session['fname']
        msg = 'Logout successfull'
        return render(request, 'login.html',{'msg': msg})
    except:
        msg = 'Logout successfull'
        return render(request, 'login.html',{'msg': msg})