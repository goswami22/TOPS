from django.test import TestCase
from .models import User

# Create your tests here.
class ChangePasswordTests(TestCase):
    def setUp(self):
        self.user = User.objects.create(
            fname='Test',
            lname='User',
            email='test@example.com',
            phone=1234567890,
            address='Test address',
            password='old-password',
        )
        session = self.client.session
        session['email'] = self.user.email
        session['fname'] = self.user.fname
        session.save()

    def test_change_password_with_matching_confirmation(self):
        response = self.client.post('/change-password/', {
            'old_password': 'old-password',
            'new_password': 'new-password',
            'confirm_password': 'new-password',
        })

        self.user.refresh_from_db()
        self.assertEqual(self.user.password, 'new-password')
        self.assertNotIn('email', self.client.session)
        self.assertContains(response, 'Please log in again')

    def test_change_password_rejects_wrong_old_password(self):
        response = self.client.post('/change-password/', {
            'old_password': 'wrong-password',
            'new_password': 'new-password',
            'confirm_password': 'new-password',
        })

        self.user.refresh_from_db()
        self.assertEqual(self.user.password, 'old-password')
        self.assertContains(response, 'Old password is incorrect')

    def test_change_password_rejects_mismatched_confirmation(self):
        response = self.client.post('/change-password/', {
            'old_password': 'old-password',
            'new_password': 'new-password',
            'confirm_password': 'different-password',
        })

        self.user.refresh_from_db()
        self.assertEqual(self.user.password, 'old-password')
        self.assertContains(response, 'confirmation do not match')
