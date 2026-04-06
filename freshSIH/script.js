// Application State
let appState = {
      donations: [],
      requests: [],
      currentUser: {
            name: "Ayush Prajapati",
            avatar: "AP",
            email: "ayush@nofoodwaste.com",
            phone: "+91 9876543210",
            address: "123 Main Street, Mumbai, India",
            notifications: true,
            darkMode: false,
            language: "english"
      },
      selectedFood: null
};

// Food images for sample data
const foodImages = {
      "Rice + Dal": "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
      "Vegetable Biryani": "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80",
      "Chicken Curry + Roti": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
      "default": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80"
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
      // Load sample data
      loadSampleData();

      // Set up event listeners
      setupEventListeners();

      // Set current date as minimum for expiry date
      const today = new Date().toISOString().split('T')[0];
      document.getElementById('expiryDate').min = today;

      // Apply saved settings
      applyUserSettings();

      // Render initial screens
      renderHomeScreen();
      renderRequestScreen();
});

// Load sample data
function loadSampleData() {
      appState.donations = [
            {
                  id: 1,
                  foodType: "Rice + Dal",
                  quantity: 8,
                  measurement: "plates",
                  description: "Freshly cooked rice with dal and vegetables",
                  expiryDate: "2023-12-15",
                  expiryTime: "20:00",
                  location: "123 Main St, City Center",
                  donor: "Community Kitchen",
                  isVeg: true,
                  isPacked: true,
                  status: "available",
                  dateAdded: "2023-12-10T10:30:00",
                  image: foodImages["Rice + Dal"]
            },
            {
                  id: 2,
                  foodType: "Vegetable Biryani",
                  quantity: 5,
                  measurement: "plates",
                  description: "Hyderabadi style biryani with raita",
                  expiryDate: "2023-12-14",
                  expiryTime: "19:00",
                  location: "456 Oak Ave, Westside",
                  donor: "Food For All",
                  isVeg: true,
                  isPacked: true,
                  status: "available",
                  dateAdded: "2023-12-10T09:15:00",
                  image: foodImages["Vegetable Biryani"]
            },
            {
                  id: 3,
                  foodType: "Chicken Curry + Roti",
                  quantity: 6,
                  measurement: "plates",
                  description: "Spicy chicken curry with fresh roti",
                  expiryDate: "2023-12-13",
                  expiryTime: "18:30",
                  location: "789 Pine Rd, East End",
                  donor: "Helping Hands",
                  isVeg: false,
                  isPacked: true,
                  status: "available",
                  dateAdded: "2023-12-09T16:45:00",
                  image: foodImages["Chicken Curry + Roti"]
            }
      ];

      appState.requests = [
            {
                  id: 101,
                  foodId: 1,
                  foodType: "Rice + Dal",
                  quantity: 2,
                  measurement: "plates",
                  donor: "Community Kitchen",
                  location: "123 Main St, City Center",
                  status: "completed",
                  dateRequested: "2023-12-10T14:20:00",
                  dateCompleted: "2023-12-10T16:45:00",
                  image: foodImages["Rice + Dal"]
            },
            {
                  id: 102,
                  foodId: 2,
                  foodType: "Vegetable Biryani",
                  quantity: 3,
                  measurement: "plates",
                  donor: "Food For All",
                  location: "456 Oak Ave, Westside",
                  status: "pending",
                  dateRequested: "2023-12-11T11:30:00",
                  image: foodImages["Vegetable Biryani"]
            }
      ];
}

// Set up event listeners
function setupEventListeners() {
      // Navigation buttons
      const navButtons = document.querySelectorAll('.nav-btn');
      navButtons.forEach(button => {
            button.addEventListener('click', function () {
                  const screenId = this.getAttribute('data-screen');
                  showScreen(screenId);

                  // Update active state
                  navButtons.forEach(btn => btn.classList.remove('active'));
                  this.classList.add('active');
            });
      });

      // Tab buttons
      const tabButtons = document.querySelectorAll('.tab-btn');
      tabButtons.forEach(button => {
            button.addEventListener('click', function () {
                  const tabId = this.getAttribute('data-tab');

                  // Update active state
                  tabButtons.forEach(btn => btn.classList.remove('active'));
                  this.classList.add('active');

                  // Show selected tab content
                  document.querySelectorAll('.tab-content').forEach(tab => {
                        tab.classList.remove('active');
                  });
                  document.getElementById(tabId + 'Tab').classList.add('active');

                  // Render content for the tab
                  if (tabId === 'donations') {
                        renderDonationHistory();
                  } else if (tabId === 'requests') {
                        renderRequestHistory();
                  }
            });
      });

      // Donation form submission
      document.getElementById('donateForm').addEventListener('submit', function (e) {
            e.preventDefault();
            addFoodDonation();
      });

      // Filter changes
      document.getElementById('foodFilter').addEventListener('change', renderRequestScreen);
      document.getElementById('sortFilter').addEventListener('change', renderRequestScreen);
}

// Apply user settings
function applyUserSettings() {
      if (appState.currentUser.darkMode) {
            document.body.classList.add('dark-mode');
      }

      // Set language selection
      const languageSelect = document.getElementById('profileLanguage');
      if (languageSelect) {
            languageSelect.value = appState.currentUser.language;
      }
}

// Show a specific screen
function showScreen(screenId) {
      // Hide all screens
      document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
      });

      // Show the requested screen
      document.getElementById(screenId).classList.add('active');

      // Reset profile views to default state
      if (screenId === 'profileScreen') {
            document.getElementById('profileView').style.display = 'block';
            document.getElementById('profileEdit').style.display = 'none';
            document.getElementById('settingsView').style.display = 'none';
            setupProfileScreen();
      }

      // Perform screen-specific initialization
      switch (screenId) {
            case 'homeScreen':
                  renderHomeScreen();
                  break;
            case 'requestScreen':
                  renderRequestScreen();
                  break;
            case 'historyScreen':
                  renderDonationHistory();
                  renderRequestHistory();
                  break;
      }
}

// Profile Screen Functions
function setupProfileScreen() {
      // Load user data into form
      document.getElementById('profileName').value = appState.currentUser.name;
      document.getElementById('profileEmail').value = appState.currentUser.email;
      document.getElementById('profilePhone').value = appState.currentUser.phone;
      document.getElementById('profileAddress').value = appState.currentUser.address;
      document.getElementById('profileNotifications').checked = appState.currentUser.notifications;
      document.getElementById('profileDarkMode').checked = appState.currentUser.darkMode;
      document.getElementById('profileLanguage').value = appState.currentUser.language;

      // Update profile display
      document.getElementById('profileNameDisplay').textContent = appState.currentUser.name;
      document.getElementById('profileEmailDisplay').textContent = appState.currentUser.email;

      // Update profile stats
      updateProfileStats();
}

function updateProfileStats() {
      const userDonations = appState.donations.filter(d => d.donor === appState.currentUser.name);
      const userRequests = appState.requests.length;

      document.getElementById('donationsCount').textContent = userDonations.length;
      document.getElementById('requestsCount').textContent = userRequests;

      // Calculate rating based on completed requests
      const completedRequests = appState.requests.filter(r => r.status === 'completed').length;
      const rating = userRequests > 0 ? (4.5 + (completedRequests / userRequests * 0.5)).toFixed(1) : "4.8";
      document.getElementById('ratingValue').textContent = rating;
}

function saveProfile() {
      // Get form values
      appState.currentUser.name = document.getElementById('profileName').value;
      appState.currentUser.email = document.getElementById('profileEmail').value;
      appState.currentUser.phone = document.getElementById('profilePhone').value;
      appState.currentUser.address = document.getElementById('profileAddress').value;

      // Update profile display
      document.getElementById('profileNameDisplay').textContent = appState.currentUser.name;
      document.getElementById('profileEmailDisplay').textContent = appState.currentUser.email;

      showNotification('Profile updated successfully!');
      cancelEditProfile();
}

function showEditProfile() {
      document.getElementById('profileView').style.display = 'none';
      document.getElementById('profileEdit').style.display = 'block';
}

function cancelEditProfile() {
      document.getElementById('profileEdit').style.display = 'none';
      document.getElementById('profileView').style.display = 'block';
      setupProfileScreen(); // Reset form to original values
}

function showSettings() {
      document.getElementById('profileView').style.display = 'none';
      document.getElementById('settingsView').style.display = 'block';
}

function saveSettings() {
      appState.currentUser.notifications = document.getElementById('profileNotifications').checked;
      appState.currentUser.darkMode = document.getElementById('profileDarkMode').checked;
      appState.currentUser.language = document.getElementById('profileLanguage').value;

      // Apply dark mode if enabled
      if (appState.currentUser.darkMode) {
            document.body.classList.add('dark-mode');
      } else {
            document.body.classList.remove('dark-mode');
      }

      showNotification('Settings saved successfully!');
      cancelSettings();
}

function cancelSettings() {
      document.getElementById('settingsView').style.display = 'none';
      document.getElementById('profileView').style.display = 'block';
      setupProfileScreen(); // Reset settings to original values
}

function showHelp() {
      const helpDialog = document.createElement('div');
      helpDialog.className = 'help-dialog';
      helpDialog.innerHTML = `
        <div class="help-content">
            <h3>Help & Support</h3>
            <p>If you need any assistance with the NoFoodWaste app, we're here to help!</p>
            
            <div class="help-contact">
                <div class="help-contact-item">
                    <i class="fas fa-envelope"></i>
                    <span>Email: support@nofoodwaste.com</span>
                </div>
                <div class="help-contact-item">
                    <i class="fas fa-phone"></i>
                    <span>Phone: +91 1800-123-4567</span>
                </div>
                <div class="help-contact-item">
                    <i class="fas fa-clock"></i>
                    <span>Available: 24/7</span>
                </div>
            </div>
            
            <div class="help-actions">
                <button class="btn-primary" onclick="closeHelp()">Close</button>
            </div>
        </div>
    `;

      document.body.appendChild(helpDialog);
}

function closeHelp() {
      const helpDialog = document.querySelector('.help-dialog');
      if (helpDialog) {
            helpDialog.remove();
      }
}

function logout() {
      if (confirm("Are you sure you want to logout?")) {
            // In a real app, this would clear authentication tokens
            // and redirect to login screen
            showNotification("You have been logged out successfully.");
            // For demo purposes, just go back to home screen
            showScreen('homeScreen');
      }
}

// Go back to previous screen
function goBack() {
      showScreen('requestScreen');
}

// Show notification
function showNotification(message, isError = false) {
      const notification = document.getElementById('notification');
      const notificationText = document.getElementById('notificationText');

      if (!notification || !notificationText) return;

      notificationText.textContent = message;
      notification.classList.remove('error');

      if (isError) {
            notification.classList.add('error');
      }

      notification.style.display = 'flex';

      // Auto hide after 5 seconds
      setTimeout(hideNotification, 5000);
}

// Hide notification
function hideNotification() {
      const notification = document.getElementById('notification');
      if (notification) {
            notification.style.display = 'none';
      }
}

// Render home screen
function renderHomeScreen() {
      const featuredFoodList = document.getElementById('featuredFoodList');

      if (!featuredFoodList) return;

      // Clear current list
      featuredFoodList.innerHTML = '';

      // Get available donations
      const availableDonations = appState.donations.filter(d => d.status === 'available');

      // Show message if no donations available
      if (availableDonations.length === 0) {
            featuredFoodList.innerHTML = `
            <div class="empty-state">
                <p>No food donations available at the moment.</p>
                <p>Be the first to donate!</p>
            </div>
        `;
            return;
      }

      // Add up to 3 featured donations
      const featuredDonations = availableDonations.slice(0, 3);

      featuredDonations.forEach(donation => {
            const foodCard = document.createElement('div');
            foodCard.className = 'food-card food-card-with-image';
            foodCard.innerHTML = `
            ${donation.image ? `<img src="${donation.image}" alt="${donation.foodType}" class="food-image">` : ''}
            <div class="food-card-header">
                <span class="food-type ${donation.isVeg ? 'veg' : 'nonveg'}">${donation.isVeg ? 'Veg' : 'Non-Veg'}</span>
                <span class="time-remaining">${getTimeRemaining(donation.expiryDate, donation.expiryTime)}</span>
            </div>
            <h3 class="food-title">${donation.foodType}</h3>
            <p class="food-quantity">${donation.quantity} ${donation.measurement}</p>
            <div class="food-details">
                <span><i class="fas fa-map-marker-alt"></i> ${getShortLocation(donation.location)}</span>
            </div>
            <div class="food-card-footer">
                <div class="donor-info">
                    <span class="donor-avatar">${donation.donor.charAt(0)}</span>
                    <span>${donation.donor}</span>
                </div>
            </div>
        `;

            foodCard.addEventListener('click', () => showFoodDetails(donation));
            featuredFoodList.appendChild(foodCard);
      });
}

// Render request screen
function renderRequestScreen() {
      const availableFoodList = document.getElementById('availableFoodList');

      if (!availableFoodList) return;

      // Clear current list
      availableFoodList.innerHTML = '';

      // Get filter values
      const foodFilter = document.getElementById('foodFilter').value;
      const sortFilter = document.getElementById('sortFilter').value;

      // Filter donations
      let filteredDonations = appState.donations.filter(d => d.status === 'available');

      if (foodFilter === 'veg') {
            filteredDonations = filteredDonations.filter(d => d.isVeg);
      } else if (foodFilter === 'nonveg') {
            filteredDonations = filteredDonations.filter(d => !d.isVeg);
      }

      // Sort donations
      if (sortFilter === 'newest') {
            filteredDonations.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
      } else if (sortFilter === 'expiry') {
            filteredDonations.sort((a, b) => {
                  const aDate = new Date(`${a.expiryDate}T${a.expiryTime}`);
                  const bDate = new Date(`${b.expiryDate}T${b.expiryTime}`);
                  return aDate - bDate;
            });
      }

      // Show message if no donations available
      if (filteredDonations.length === 0) {
            availableFoodList.innerHTML = `
            <div class="empty-state">
                <p>No food donations match your filters.</p>
                <p>Try changing your filters or check back later.</p>
            </div>
        `;
            return;
      }

      // Add donations to list
      filteredDonations.forEach(donation => {
            const foodCard = document.createElement('div');
            foodCard.className = 'food-card food-card-with-image';
            foodCard.innerHTML = `
            ${donation.image ? `<img src="${donation.image}" alt="${donation.foodType}" class="food-image">` : ''}
            <div class="food-card-header">
                <span class="food-type ${donation.isVeg ? 'veg' : 'nonveg'}">${donation.isVeg ? 'Veg' : 'Non-Veg'}</span>
                <span class="time-remaining">${getTimeRemaining(donation.expiryDate, donation.expiryTime)}</span>
            </div>
            <h3 class="food-title">${donation.foodType}</h3>
            <p class="food-quantity">${donation.quantity} ${donation.measurement}</p>
            <div class="food-details">
                <span><i class="fas fa-map-marker-alt"></i> ${getShortLocation(donation.location)}</span>
                <span><i class="fas fa-clock"></i> Until ${formatTime(donation.expiryTime)}</span>
            </div>
            <div class="food-card-footer">
                <div class="donor-info">
                    <span class="donor-avatar">${donation.donor.charAt(0)}</span>
                    <span>${donation.donor}</span>
                </div>
                <button class="btn-primary" onclick="event.stopPropagation(); showFoodDetails(${donation.id})">View Details</button>
            </div>
        `;

            foodCard.addEventListener('click', () => showFoodDetails(donation));
            availableFoodList.appendChild(foodCard);
      });
}

// Show food details
function showFoodDetails(donation) {
      // Find donation if ID is passed
      if (typeof donation === 'number') {
            donation = appState.donations.find(d => d.id === donation);
      }

      if (!donation) return;

      // Store selected food
      appState.selectedFood = donation;

      // Update details screen
      document.getElementById('detailFoodType').className = `food-type-badge ${donation.isVeg ? 'veg' : 'nonveg'}`;
      document.getElementById('detailFoodType').textContent = donation.isVeg ? 'Veg' : 'Non-Veg';
      document.getElementById('detailFoodTitle').textContent = donation.foodType;
      document.getElementById('detailQuantity').textContent = `${donation.quantity} ${donation.measurement}`;
      document.getElementById('detailDescription').textContent = donation.description;
      document.getElementById('detailExpiry').textContent = `${formatDate(donation.expiryDate)} at ${formatTime(donation.expiryTime)}`;
      document.getElementById('detailLocation').textContent = donation.location;
      document.getElementById('detailDonor').textContent = donation.donor;

      // Set food image
      const foodImage = document.getElementById('detailFoodImage');
      if (foodImage) {
            foodImage.src = donation.image || foodImages.default;
            foodImage.alt = donation.foodType;
      }

      // Show details screen
      showScreen('detailsScreen');
}

// Request food
function requestFood() {
      if (!appState.selectedFood) return;

      // Create a new request
      const newRequest = {
            id: Date.now(),
            foodId: appState.selectedFood.id,
            foodType: appState.selectedFood.foodType,
            quantity: 1, // Default quantity, could be made customizable
            measurement: appState.selectedFood.measurement,
            donor: appState.selectedFood.donor,
            location: appState.selectedFood.location,
            status: "pending",
            dateRequested: new Date().toISOString(),
            image: appState.selectedFood.image
      };

      // Add to requests
      appState.requests.push(newRequest);

      // Update confirmation details
      document.getElementById('confirmFood').textContent = appState.selectedFood.foodType;
      document.getElementById('confirmQuantity').textContent = `1 ${appState.selectedFood.measurement}`;
      document.getElementById('confirmLocation').textContent = appState.selectedFood.location;

      // Show confirmation screen
      showScreen('confirmScreen');

      // Show notification
      showNotification('Your request has been submitted successfully!');
}

// Share food details
function shareFood() {
      if (!appState.selectedFood) return;

      // Check if the Web Share API is supported
      if (navigator.share) {
            navigator.share({
                  title: 'Food Available - NoFoodWaste',
                  text: `Check out this ${appState.selectedFood.foodType} available on NoFoodWaste!`,
                  url: window.location.href
            })
                  .then(() => console.log('Successful share'))
                  .catch((error) => console.log('Error sharing:', error));
      } else {
            showNotification('Web Share API not supported in your browser', true);
      }
}

// Add food donation
function addFoodDonation() {
      // Get form values
      const foodType = document.getElementById('foodType').value;
      const foodImage = document.getElementById('foodImage').value;
      const quantity = parseInt(document.getElementById('quantity').value);
      const measurement = document.getElementById('measurement').value;
      const description = document.getElementById('description').value;
      const expiryDate = document.getElementById('expiryDate').value;
      const expiryTime = document.getElementById('expiryTime').value;
      const location = document.getElementById('location').value;
      const isVeg = document.getElementById('isVeg').checked;
      const isPacked = document.getElementById('isPacked').checked;

      // Validate form
      if (!foodType || !quantity || !expiryDate || !expiryTime || !location) {
            showNotification('Please fill in all required fields', true);
            return;
      }

      if (!isPacked) {
            showNotification('Please confirm that the food is properly packed', true);
            return;
      }

      // Create new donation
      const newDonation = {
            id: Date.now(),
            foodType,
            quantity,
            measurement,
            description,
            expiryDate,
            expiryTime,
            location,
            donor: appState.currentUser.name,
            isVeg,
            isPacked,
            status: "available",
            dateAdded: new Date().toISOString(),
            image: foodImage || foodImages.default
      };

      // Add to donations
      appState.donations.push(newDonation);

      // Reset form
      document.getElementById('donateForm').reset();

      // Show home screen
      showScreen('homeScreen');

      // Show notification
      showNotification('Your food donation has been added successfully!');
}

// Render donation history
function renderDonationHistory() {
      const donationHistory = document.getElementById('donationHistory');

      if (!donationHistory) return;

      // Clear current list
      donationHistory.innerHTML = '';

      // Get user's donations
      const userDonations = appState.donations.filter(d => d.donor === appState.currentUser.name);

      // Show message if no donations
      if (userDonations.length === 0) {
            donationHistory.innerHTML = `
            <div class="empty-state">
                <p>You haven't donated any food yet.</p>
                <p>Click the "Donate" tab to get started!</p>
            </div>
        `;
            return;
      }

      // Add donations to history
      userDonations.forEach(donation => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item with-image';

            // Count requests for this donation
            const requestCount = appState.requests.filter(r => r.foodId === donation.id).length;

            historyItem.innerHTML = `
            ${donation.image ? `<img src="${donation.image}" alt="${donation.foodType}" class="history-item-image">` : ''}
            <div class="history-item-content">
                <div class="history-item-header">
                    <h4>${donation.foodType}</h4>
                    <span class="history-status ${donation.status === 'available' ? 'pending' : 'completed'}">${donation.status === 'available' ? 'Available' : 'Claimed'}</span>
                </div>
                <p>${donation.quantity} ${donation.measurement} • ${formatDate(donation.dateAdded)}</p>
                <div class="history-item-details">
                    <span>${requestCount} request${requestCount !== 1 ? 's' : ''}</span>
                    <span>Expires: ${formatDate(donation.expiryDate)}</span>
                </div>
            </div>
        `;

            donationHistory.appendChild(historyItem);
      });
}

// Render request history
function renderRequestHistory() {
      const requestHistory = document.getElementById('requestHistory');

      if (!requestHistory) return;

      // Clear current list
      requestHistory.innerHTML = '';

      // Get user's requests
      const userRequests = appState.requests;

      // Show message if no requests
      if (userRequests.length === 0) {
            requestHistory.innerHTML = `
            <div class="empty-state">
                <p>You haven't requested any food yet.</p>
                <p>Browse available food and make a request!</p>
            </div>
        `;
            return;
      }

      // Add requests to history
      userRequests.forEach(request => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item with-image';

            // Find the donation to get the image
            const donation = appState.donations.find(d => d.id === request.foodId);
            const requestImage = donation ? donation.image : foodImages.default;

            historyItem.innerHTML = `
            ${requestImage ? `<img src="${requestImage}" alt="${request.foodType}" class="history-item-image">` : ''}
            <div class="history-item-content">
                <div class="history-item-header">
                    <h4>${request.foodType}</h4>
                    <span class="history-status ${request.status === 'pending' ? 'pending' : 'completed'}">${request.status === 'pending' ? 'Pending' : 'Completed'}</span>
                </div>
                <p>${request.quantity} ${request.measurement} • ${formatDate(request.dateRequested)}</p>
                <div class="history-item-details">
                    <span>From: ${request.donor}</span>
                    <span>Pickup: ${getShortLocation(request.location)}</span>
                </div>
            </div>
        `;

            requestHistory.appendChild(historyItem);
      });
}

// Utility function to format date
function formatDate(dateString) {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
}

// Utility function to format time
function formatTime(timeString) {
      const [hours, minutes] = timeString.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      return `${formattedHour}:${minutes} ${ampm}`;
}

// Utility function to get short location
function getShortLocation(location) {
      if (location.length <= 25) return location;
      return location.substring(0, 22) + '...';
}

// Utility function to get time remaining
function getTimeRemaining(expiryDate, expiryTime) {
      const now = new Date();
      const expiry = new Date(`${expiryDate}T${expiryTime}`);
      const diff = expiry - now;

      if (diff < 0) return 'Expired';

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const days = Math.floor(hours / 24);

      if (days > 0) {
            return `${days} day${days !== 1 ? 's' : ''} left`;
      } else if (hours > 0) {
            return `${hours} hour${hours !== 1 ? 's' : ''} left`;
      } else {
            return 'Less than 1 hour left';
      }
}






let volunteers = [];

// Add volunteer
function addVolunteer() {
    const name = document.getElementById('volunteerName').value;
    const task = document.getElementById('volunteerTask').value;

    if (!name || !task) {
        alert('Please fill both Name and Task.');
        return;
    }

    const volunteer = {
        name: name,
        task: task,
        status: 'Pending'
    };

    volunteers.push(volunteer);
    updateVolunteerTable();

    // Clear inputs
    document.getElementById('volunteerName').value = '';
    document.getElementById('volunteerTask').value = '';
}

// Update table
function updateVolunteerTable() {
    const tbody = document.getElementById('volunteerTable').querySelector('tbody');
    tbody.innerHTML = '';
    volunteers.forEach((vol, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${vol.name}</td>
            <td>${vol.task}</td>
            <td>${vol.status}</td>
            <td>
                <button onclick="changeStatus(${index})">Next Status</button>
                <button onclick="removeVolunteer(${index})">Remove</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Change status
function changeStatus(index) {
    const statuses = ['Pending', 'In Progress', 'Completed'];
    let current = volunteers[index].status;
    let nextIndex = (statuses.indexOf(current) + 1) % statuses.length;
    volunteers[index].status = statuses[nextIndex];
    updateVolunteerTable();
}

// Remove volunteer
function removeVolunteer(index) {
    volunteers.splice(index, 1);
    updateVolunteerTable();
}



// Show notification with message
function showNotification(message, type = "success") {
    const notification = document.getElementById("notification");
    const notificationText = document.getElementById("notificationText");

    // Color based on type
    if (type === "error") {
        notification.style.background = "#e74c3c"; // red
    } else {
        notification.style.background = "#27ae60"; // green
    }

    notificationText.innerText = message;
    notification.style.display = "flex";
    notification.style.opacity = "1";

    // Auto hide after 4 sec
    setTimeout(() => {
        hideNotification();
    }, 4000);
}

// Hide notification
function hideNotification() {
    const notification = document.getElementById("notification");
    notification.style.opacity = "0";
    setTimeout(() => {
        notification.style.display = "none";
    }, 300);
}


// Donation form submit handler
document.getElementById("donateForm").addEventListener("submit", function (e) {
    e.preventDefault(); // page reload stop

    // yahan aap backend save logic laga sakte ho
    showNotification("Donation submitted successfully!");

    // optional: reset form
    this.reset();

    // home screen par wapas bhejna ho to:
    showScreen("homeScreen");
});




function addVolunteer() {
    const name = document.getElementById("volunteerName").value.trim();
    const task = document.getElementById("volunteerTask").value.trim();
    const tableBody = document.querySelector("#volunteerTable tbody");

    // Validation
    if (name === "" || task === "") {
        showNotification("Please enter both name and task!", "warning");
        return;
    }

    // Naya row create karna
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${task}</td>
        <td><span class="status">Pending</span></td>
        <td>
            <button class="btn-small btn-success" onclick="updateStatus(this, 'Completed')">Mark Completed</button>
            <button class="btn-small btn-danger" onclick="deleteVolunteer(this)">Delete</button>
        </td>
    `;

    // Table me add karna
    tableBody.appendChild(row);

    // Notification
    showNotification("Volunteer added successfully!");

    // Form clear karna
    document.getElementById("volunteerName").value = "";
    document.getElementById("volunteerTask").value = "";
}

// Volunteer status update
function updateStatus(button, status) {
    const row = button.closest("tr");
    row.querySelector(".status").innerText = status;
    showNotification(`Volunteer marked as ${status}`);
}

// Volunteer delete
function deleteVolunteer(button) {
    const row = button.closest("tr");
    row.remove();
    showNotification("Volunteer deleted successfully", "error");
}
