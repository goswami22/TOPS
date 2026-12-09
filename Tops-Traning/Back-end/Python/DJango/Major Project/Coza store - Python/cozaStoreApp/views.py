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
    
def profile(request):
    user = User.objects.get(email = request.session['email'])
    if request.method == 'POST':
        user.fname = request.POST['fname']
        user.lname = request.POST['lname']
        user.email = request.POST['email']
        user.phone = request.POST['phone']
        user.address = request.POST['address']
        user.save()
        msg = 'Profile updated successfully'
        return render(request, 'profile.html', {'user':user, 'msg': msg})
    else:
        return render(request, 'profile.html', {'user':user})
    
def change_password(request):
    if request.method == 'POST':
        user = User.objects.get(email = request.session['email'])
        if user.password == request.POST['old_password']:
            if request.POST['new_password'] == request.POST['confirm_password']:
                if user.password != request.POST['new_password']:
                    user.password = request.POST['new_password']
                    user.save()
                    request.session.pop('email', None)
                    request.session.pop('fname', None)
                    msg = 'Password Change successfull. please login again'
                    return render(request, 'login.html',{'msg': msg})
                else:
                    msg = 'New Password are differnt to old password'
                    return render(request, 'change-password.html', {'msg': msg})    
            else:
                msg = 'New Password and confirn password Does not match'
                return render(request, 'change-password.html', {'msg': msg})
        else:
            msg = 'Password incorrect'
            return render(request, 'change-password.html')
    else: 
        return render(request, 'change-password.html')