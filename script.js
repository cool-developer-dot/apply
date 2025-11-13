// Mobile Navigation Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = mobileToggle.querySelectorAll('span');
    if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Active Navigation Highlight on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

function activateNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinksAll.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', activateNavOnScroll);

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// File Upload Display
const fileInput = document.getElementById('resume');
const fileName = document.querySelector('.file-name');
const fileLabel = document.querySelector('.file-label');

fileInput.addEventListener('change', function(e) {
    if (e.target.files.length > 0) {
        const file = e.target.files[0];
        fileName.textContent = `Selected: ${file.name}`;
        fileLabel.style.borderColor = 'var(--primary-color)';
        fileLabel.style.background = 'rgba(230, 0, 18, 0.05)';
    } else {
        fileName.textContent = '';
        fileLabel.style.borderColor = 'var(--border-color)';
        fileLabel.style.background = 'transparent';
    }
});

// Form Submission
const applicationForm = document.getElementById('applicationForm');

// Date of Birth - Combine dropdowns into single date
const dobDay = document.getElementById('dobDay');
const dobMonth = document.getElementById('dobMonth');
const dobYear = document.getElementById('dobYear');

// Add hidden input for combined date
let dateOfBirthHidden = document.createElement('input');
dateOfBirthHidden.type = 'hidden';
dateOfBirthHidden.name = 'dateOfBirth';
dateOfBirthHidden.id = 'dateOfBirthCombined';
if (applicationForm) {
    applicationForm.appendChild(dateOfBirthHidden);
}

// Update combined date when any dropdown changes
if (dobDay && dobMonth && dobYear) {
    [dobDay, dobMonth, dobYear].forEach(field => {
        field.addEventListener('change', updateDateOfBirth);
    });
}

function updateDateOfBirth() {
    if (dobDay.value && dobMonth.value && dobYear.value) {
        const dateString = `${dobYear.value}-${dobMonth.value}-${dobDay.value}`;
        dateOfBirthHidden.value = dateString;
    }
}

applicationForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Ensure date of birth is combined before submission
    updateDateOfBirth();
    
    // Show loading state
    const submitButton = applicationForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⏳</span> Submitting...';
    submitButton.disabled = true;
    
    try {
        // Get form data
        const formData = new FormData(applicationForm);
        
        // Send data to backend (works for both local and deployed)
        const apiUrl = window.location.origin + '/api/applications';
        const response = await fetch(apiUrl, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (response.ok && result.status === 'success') {
            // Display success message
            showSuccessMessage(result.message, result.data);
            
            // Reset form
            applicationForm.reset();
            fileName.textContent = '';
            fileLabel.style.borderColor = 'var(--border-color)';
            fileLabel.style.background = 'transparent';
            
            console.log('Application submitted successfully:', result.data);
        } else {
            // Display error message
            showErrorMessage(result.message || 'Failed to submit application');
        }
        
    } catch (error) {
        console.error('Error submitting application:', error);
        showErrorMessage('Network error. Please check if the server is running and try again.');
    } finally {
        // Restore button state
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
    }
});

function showSuccessMessage(message = 'Application submitted successfully!', data = null) {
    // Create success message overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const messageBox = document.createElement('div');
    messageBox.style.cssText = `
        background: white;
        padding: 48px;
        border-radius: 16px;
        text-align: center;
        max-width: 500px;
        margin: 20px;
        animation: slideUp 0.4s ease;
    `;
    
    let dataInfo = '';
    if (data) {
        dataInfo = `
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: left;">
                <p style="margin: 8px 0; color: #666; font-size: 14px;"><strong>Application ID:</strong> ${data.applicationId}</p>
                <p style="margin: 8px 0; color: #666; font-size: 14px;"><strong>Name:</strong> ${data.applicantName}</p>
                <p style="margin: 8px 0; color: #666; font-size: 14px;"><strong>Email:</strong> ${data.email}</p>
                <p style="margin: 8px 0; color: #666; font-size: 14px;"><strong>Program:</strong> ${data.program}</p>
            </div>
        `;
    }
    
    messageBox.innerHTML = `
        <div style="width: 80px; height: 80px; background: rgba(0, 200, 0, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00C800" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        </div>
        <h2 style="font-size: 28px; margin-bottom: 12px; color: #1a1a1a;">Success!</h2>
        <p style="color: #666; font-size: 16px; margin-bottom: 16px;">${message}</p>
        ${dataInfo}
        <button onclick="this.closest('[style*=fixed]').remove()" style="background: #E60012; color: white; border: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.3s;">
            Close
        </button>
    `;
    
    overlay.appendChild(messageBox);
    document.body.appendChild(overlay);
    
    // Add animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Auto close after 7 seconds
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.remove();
        }
    }, 7000);
}

function showErrorMessage(message) {
    // Create error message overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const messageBox = document.createElement('div');
    messageBox.style.cssText = `
        background: white;
        padding: 48px;
        border-radius: 16px;
        text-align: center;
        max-width: 500px;
        margin: 20px;
        animation: slideUp 0.4s ease;
    `;
    
    messageBox.innerHTML = `
        <div style="width: 80px; height: 80px; background: rgba(230, 0, 18, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E60012" stroke-width="3">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
        </div>
        <h2 style="font-size: 28px; margin-bottom: 12px; color: #1a1a1a;">Oops!</h2>
        <p style="color: #666; font-size: 16px; margin-bottom: 24px;">${message}</p>
        <button onclick="this.closest('[style*=fixed]').remove()" style="background: #E60012; color: white; border: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.3s;">
            Close
        </button>
    `;
    
    overlay.appendChild(messageBox);
    document.body.appendChild(overlay);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (overlay.parentNode) {
            overlay.remove();
        }
    }, 5000);
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroPattern = document.querySelector('.hero-pattern');
    if (heroPattern) {
        heroPattern.style.transform = `translateY(${scrolled * 0.5}px) rotate(${scrolled * 0.1}deg)`;
    }
});

// Conditional display for European and Other Countries fields
const traveledAbroadSelect = document.getElementById('traveledAbroad');
const europeanCountriesGroup = document.getElementById('europeanCountriesGroup');
const otherCountriesGroup = document.getElementById('otherCountriesGroup');
const europeanCountriesSelect = document.getElementById('europeanCountriesVisited');
const otherCountriesInput = document.getElementById('otherCountriesVisited');

if (traveledAbroadSelect) {
    traveledAbroadSelect.addEventListener('change', function() {
        if (this.value === 'Yes') {
            europeanCountriesGroup.style.display = 'block';
            otherCountriesGroup.style.display = 'block';
        } else {
            europeanCountriesGroup.style.display = 'none';
            otherCountriesGroup.style.display = 'none';
            // Clear selections
            Array.from(europeanCountriesSelect.options).forEach(option => option.selected = false);
            otherCountriesInput.value = '';
        }
    });
}

// Dynamic Detailed Sibling Fields
const numberOfSiblingsDetailedSelect = document.getElementById('numberOfSiblingsDetailed');
const siblingsDetailedContainer = document.getElementById('siblingsDetailedContainer');

// European countries array for sibling work location
const europeanCountries = [
    'Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czech Republic',
    'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece',
    'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg',
    'Malta', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia',
    'Slovenia', 'Spain', 'Sweden', 'United Kingdom', 'Switzerland', 'Norway', 'Iceland'
];

if (numberOfSiblingsDetailedSelect) {
    numberOfSiblingsDetailedSelect.addEventListener('change', function() {
        const numSiblings = parseInt(this.value) || 0;
        generateDetailedSiblingCards(numSiblings);
    });
}

function generateDetailedSiblingCards(count) {
    siblingsDetailedContainer.innerHTML = '';
    
    for (let i = 1; i <= count; i++) {
        const siblingCard = document.createElement('div');
        siblingCard.className = 'sibling-detailed-card';
        siblingCard.innerHTML = `
            <div class="sibling-card-header">
                <div class="sibling-number-badge">${i}</div>
                <h4 class="sibling-card-title">Sibling/Brother ${i} Details</h4>
            </div>
            
            <div class="sibling-card-body">
                <div class="form-row">
                    <div class="form-group">
                        <label for="sibling${i}Name" class="form-label">Full Name *</label>
                        <input type="text" 
                               id="sibling${i}Name"
                               name="sibling${i}Name" 
                               class="form-input"
                               placeholder="Enter full name"
                               required>
                    </div>
                    <div class="form-group">
                        <label for="sibling${i}Age" class="form-label">Age</label>
                        <input type="number" 
                               id="sibling${i}Age"
                               name="sibling${i}Age" 
                               class="form-input"
                               min="1"
                               max="100"
                               placeholder="Age">
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="sibling${i}Profession" class="form-label">Profession/Occupation *</label>
                        <input type="text" 
                               id="sibling${i}Profession"
                               name="sibling${i}Profession" 
                               class="form-input"
                               placeholder="e.g., Engineer, Doctor, Student"
                               required>
                    </div>
                    <div class="form-group">
                        <label for="sibling${i}CompanyName" class="form-label">Company/Organization Name *</label>
                        <input type="text" 
                               id="sibling${i}CompanyName"
                               name="sibling${i}CompanyName" 
                               class="form-input"
                               placeholder="Company or university name"
                               required>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="sibling${i}WorkingAbroad" class="form-label">Working/Living Outside Home Country? *</label>
                        <select id="sibling${i}WorkingAbroad"
                                name="sibling${i}WorkingAbroad" 
                                class="form-input sibling-abroad-select"
                                data-sibling="${i}"
                                required>
                            <option value="">Select</option>
                            <option value="No">No - In Home Country</option>
                            <option value="Yes">Yes - Working Abroad</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sibling${i}WorkCountry" class="form-label">Work Country/Location *</label>
                        <input type="text" 
                               id="sibling${i}WorkCountry"
                               name="sibling${i}WorkCountry" 
                               class="form-input"
                               placeholder="e.g., Pakistan, Germany, UAE"
                               required>
                    </div>
                </div>
                
                <div id="sibling${i}EuropeanSection" class="sibling-working-abroad-section" style="display: none;">
                    <label for="sibling${i}EuropeanCountry" class="form-label">
                        <strong>European Country (if working in Europe)</strong>
                    </label>
                    <select id="sibling${i}EuropeanCountry"
                            name="sibling${i}EuropeanCountry" 
                            class="form-input">
                        <option value="">Select European Country</option>
                        ${europeanCountries.map(country => `<option value="${country}">${country}</option>`).join('')}
                    </select>
                    <small class="form-hint">Select if your sibling is working in a European country</small>
                </div>
            </div>
        `;
        
        siblingsDetailedContainer.appendChild(siblingCard);
        
        // Add event listener for working abroad selection
        const abroadSelect = siblingCard.querySelector('.sibling-abroad-select');
        const europeanSection = siblingCard.querySelector(`#sibling${i}EuropeanSection`);
        
        abroadSelect.addEventListener('change', function() {
            if (this.value === 'Yes') {
                europeanSection.style.display = 'block';
            } else {
                europeanSection.style.display = 'none';
                const europeanSelect = europeanSection.querySelector('select');
                europeanSelect.value = '';
            }
        });
    }
}

// Also keep the old simple siblings counter for reference
const numberOfSiblingsInput = document.getElementById('numberOfSiblings');
if (numberOfSiblingsInput) {
    // Update the detailed selector when simple counter changes
    numberOfSiblingsInput.addEventListener('input', function() {
        const numSiblings = Math.min(parseInt(this.value) || 0, 3);
        if (numberOfSiblingsDetailedSelect && numSiblings <= 3) {
            numberOfSiblingsDetailedSelect.value = numSiblings.toString();
            generateDetailedSiblingCards(numSiblings);
        }
    });
}

// CNIC Validation and Formatting
const cnicInput = document.getElementById('cnic');
if (cnicInput) {
    cnicInput.addEventListener('input', function(e) {
        // Remove all non-digits
        let value = e.target.value.replace(/\D/g, '');
        
        // Format: XXXXX-XXXXXXX-X
        if (value.length > 5) {
            value = value.substring(0, 5) + '-' + value.substring(5);
        }
        if (value.length > 13) {
            value = value.substring(0, 13) + '-' + value.substring(13);
        }
        if (value.length > 15) {
            value = value.substring(0, 15);
        }
        
        e.target.value = value;
    });
    
    cnicInput.addEventListener('blur', function() {
        const cnicPattern = /^\d{5}-\d{7}-\d{1}$/;
        if (this.value && !cnicPattern.test(this.value)) {
            this.style.borderColor = '#ff4444';
            if (!document.querySelector('.cnic-error')) {
                const errorMsg = document.createElement('small');
                errorMsg.className = 'cnic-error';
                errorMsg.style.color = '#ff4444';
                errorMsg.style.fontSize = '12px';
                errorMsg.style.display = 'block';
                errorMsg.style.marginTop = '4px';
                errorMsg.textContent = 'Invalid CNIC format. Use: XXXXX-XXXXXXX-X';
                this.parentElement.appendChild(errorMsg);
            }
        } else {
            this.style.borderColor = 'var(--border-color)';
            const errorMsg = this.parentElement.querySelector('.cnic-error');
            if (errorMsg) {
                errorMsg.remove();
            }
        }
    });
}

// Form validation with visual feedback
const inputs = document.querySelectorAll('.form-input, .form-textarea');

inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
            this.style.borderColor = '#ff4444';
        } else {
            this.style.borderColor = 'var(--border-color)';
        }
    });
    
    input.addEventListener('input', function() {
        if (this.value.trim()) {
            this.style.borderColor = 'var(--border-color)';
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.program-card, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    activateNavOnScroll();
});

