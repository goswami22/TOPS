from django.test import TestCase
from django.urls import reverse

from .models import User


class SignupViewTests(TestCase):
    def test_signup_saves_address(self):
        response = self.client.post(
            reverse('signup'),
            {
                'fname': 'Test',
                'lname': 'User',
                'email': 'test@example.com',
                'phone': '1234567890',
                'address': '123 Test Street',
                'password': 'secret',
            },
        )

        self.assertEqual(response.status_code, 200)
        user = User.objects.get(email='test@example.com')
        self.assertEqual(user.address, '123 Test Street')
