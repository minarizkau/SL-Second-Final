import requests
import sys
from datetime import datetime
import uuid
import json

class SoulAlignmentAPITester:
    def __init__(self, base_url="https://dj5-build.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")

            self.test_results.append({
                'name': name,
                'endpoint': endpoint,
                'method': method,
                'expected_status': expected_status,
                'actual_status': response.status_code,
                'success': success,
                'response_preview': response.text[:200] if not success else "Success"
            })

            return success, response.json() if success and response.text else {}

        except requests.exceptions.RequestException as e:
            print(f"❌ Failed - Network Error: {str(e)}")
            self.test_results.append({
                'name': name,
                'endpoint': endpoint,
                'method': method,
                'expected_status': expected_status,
                'actual_status': 'Network Error',
                'success': False,
                'response_preview': str(e)
            })
            return False, {}

    def test_health_check(self):
        """Test health endpoint"""
        success, response = self.run_test(
            "Health Check",
            "GET",
            "api/health",
            200
        )
        return success

    def test_api_root(self):
        """Test API root endpoint"""
        success, response = self.run_test(
            "API Root",
            "GET",
            "api/",
            200
        )
        return success

    def test_create_booking(self):
        """Test booking creation"""
        test_booking = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "+61400000000",
            "eventType": "Festival",
            "eventDate": "2024-12-25",
            "venue": "Test Venue",
            "message": "This is a test booking inquiry.",
            "artistName": "Soul Alignment"
        }
        
        success, response = self.run_test(
            "Create Booking",
            "POST",
            "api/bookings",
            200,
            data=test_booking
        )
        
        if success and 'id' in response:
            print(f"   Created booking ID: {response['id']}")
            return True, response['id']
        return False, None

    def test_get_bookings(self):
        """Test getting all bookings"""
        success, response = self.run_test(
            "Get All Bookings",
            "GET",
            "api/bookings",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} bookings")
            return True
        return False

    def test_get_booking_by_id(self, booking_id):
        """Test getting a specific booking"""
        if not booking_id:
            print("⚠️  Skipping - No booking ID available")
            return True
            
        success, response = self.run_test(
            f"Get Booking by ID",
            "GET",
            f"api/bookings/{booking_id}",
            200
        )
        return success

    def test_create_status_check(self):
        """Test status check creation"""
        status_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        
        success, response = self.run_test(
            "Create Status Check",
            "POST",
            "api/status",
            200,
            data=status_data
        )
        return success

    def test_get_status_checks(self):
        """Test getting all status checks"""
        success, response = self.run_test(
            "Get Status Checks",
            "GET",
            "api/status",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} status checks")
            return True
        return False

    def test_contact_form(self):
        """Test contact form submission"""
        contact_data = {
            "name": f"Test Contact {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "subject": "Test Subject",
            "message": "This is a test contact form submission."
        }
        
        success, response = self.run_test(
            "Submit Contact Form",
            "POST",
            "api/contact",
            200,
            data=contact_data
        )
        return success

def main():
    print("🎵 Soul Alignment Website - Backend API Testing 🎵")
    print("=" * 60)
    
    # Setup
    tester = SoulAlignmentAPITester()
    booking_id = None

    # Run all tests
    test_functions = [
        ('Health Check', tester.test_health_check),
        ('API Root', tester.test_api_root),
        ('Create Status Check', tester.test_create_status_check),
        ('Get Status Checks', tester.test_get_status_checks),
        ('Contact Form', tester.test_contact_form),
        ('Get All Bookings', tester.test_get_bookings),
    ]

    # Test booking creation and retrieval
    print(f"\n🔍 Testing Create Booking...")
    success, booking_id = tester.test_create_booking()
    if success:
        print(f"\n🔍 Testing Get Booking by ID...")
        tester.test_get_booking_by_id(booking_id)

    # Run other tests
    for test_name, test_func in test_functions:
        try:
            test_func()
        except Exception as e:
            print(f"❌ {test_name} failed with exception: {str(e)}")

    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 FINAL RESULTS")
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"Success rate: {(tester.tests_passed/tester.tests_run*100):.1f}%" if tester.tests_run > 0 else "0%")
    
    # Print failed tests summary
    failed_tests = [r for r in tester.test_results if not r['success']]
    if failed_tests:
        print(f"\n❌ FAILED TESTS:")
        for test in failed_tests:
            print(f"   • {test['name']} - {test['endpoint']} - Status: {test['actual_status']}")
            print(f"     Error: {test['response_preview']}")
    else:
        print(f"\n✅ All tests passed!")

    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())