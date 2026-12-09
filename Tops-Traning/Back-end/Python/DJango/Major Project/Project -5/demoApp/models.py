from django.db import models

# Create your models here.
class Contact(models.Model):
    fname = models.CharField(max_length=100)
    lname = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    
    def __str__(self):
        return self.fname
    
class User(models.Model):
    fname = models.CharField(max_length=100)
    lname = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.PositiveIntegerField()
    address = models.TextField()
    password = models.TextField()
    profile_picture = models.ImageField(upload_to='profile_picture/', default='', blank=True)
    usertype = models.CharField(max_length=100, default="buyer")
    
    def __str__(self):
        return self.fname + ' ' + self.lname