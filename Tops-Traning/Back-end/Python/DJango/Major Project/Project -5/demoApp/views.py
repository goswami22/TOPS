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
                    password = request.POST['password'],
                    usertype = request.POST['usertype']
                )
                msg = 'User Signup Successfully'
                return render(request, 'signup.html', {'msg':msg})
            else:
                msg = 'Password Does not match'
                return render(request, 'signup.html', {'msg':msg})
    else:
        return render(request, 'signup.html')
    

def login(request):
    if request.method == 'POST':
        try:
            user = User.objects.get(email= request.POST['email'])
            if user.password == request.POST['password']:
                request.session['email']=user.email
                request.session['fname']=user.fname
                if user.usertype == 'buyer': 
                    return render(request, 'index.html')
                else:
                    return render(request, 'seller-index.html')
            else:
                msg = 'Password incorrect'
                return render(request, 'login.html', {'msg': msg})
        except:
            msg = 'Email not Registered'
            return render(request, 'login.html', {'msg': msg})
                
                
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
    
def Change_password(request):
    if request.method == 'POST':
        user = User.objects.get(email=request.session['email'])
        if user.password == request.POST['old_password']:
            if request.POST['new_password'] ==request.POST['cnpassword']:
                if user.password != request.POST['new_password']:
                    user.password = request.POST['new_password']
                    user.save()
                    del request.session['email']
                    del request.session['fname']
                    msg = 'Your password successfully changed. please Login again'                
                    return render(request, 'login.html', {'msg': msg})        
                else:
                    msg = 'New password not same as old password'
                    return render(request, 'Change-password.html', {'msg': msg})        
            else:
                msg = 'New Password and Confirm Password Not match'
                return render(request, 'Change-password.html', {'msg': msg})    
        else:
            msg = 'Password Does not match'
            return render(request, 'Change-password.html', {'msg': msg})
    else:
        return render(request, 'Change-password.html')

def profile(request):
    user = User.objects.get(email = request.session['email'])
    if request.method == 'POST':
        user.fname = request.POST['fname']
        user.lname = request.POST['lname']
        user.email = request.POST['email']
        user.phone = request.POST['phone']
        user.address = request.POST['address']
        user.save()
        request.session['fname'] = user.fname   
        msg = 'User updated successfully'
        return render(request, 'profile.html', {'user': user, 'msg': msg })
    else:
        return render(request, 'profile.html', {'user': user})