// ===== DOM Elements =====
const themeSwitch = document.getElementById('theme-switch');
const amazonUrlInput = document.getElementById('amazon-url');
const clearInputBtn = document.getElementById('clear-input');
const summarizeBtn = document.getElementById('summarize-btn');
const resetBtn = document.getElementById('reset-btn');
const validationMessage = document.getElementById('validation-message');
const loadingSection = document.getElementById('loading-section');
const resultsSection = document.getElementById('results-section');
const aspectCards = document.querySelector('.aspect-cards');
const prosList = document.getElementById('pros-list');
const consList = document.getElementById('cons-list');
const loadingStatus = document.getElementById('loading-status');
const progressBar = document.querySelector('.progress-bar');
const productImage = document.getElementById('product-image');
const productTitle = document.getElementById('product-title');
const productRating = document.getElementById('product-rating');
const reviewCount = document.getElementById('review-count');
const titleElement = document.getElementById('title');

// ===== Mock Data - Product Categories =====
const productCategories = {
    electronics: {
        aspects: {
            quality: { rating: 4.5, verdict: "Excellent", className: "excellent" },
            performance: { rating: 4.2, verdict: "Excellent", className: "excellent" },
            design: { rating: 4.0, verdict: "Good", className: "good" },
            durability: { rating: 3.8, verdict: "Good", className: "good" },
            price: { rating: 3.2, verdict: "Average", className: "average" },
            packaging: { rating: 3.5, verdict: "Good", className: "good" }
        },
        pros: [
            "Exceptional build quality with premium materials",
            "Fast performance with minimal lag",
            "Modern sleek design fits well in any setting",
            "Long battery life exceeding manufacturer claims",
            "Intuitive user interface requires minimal learning curve"
        ],
        cons: [
            "Price point higher than comparable alternatives",
            "Limited color options available",
            "Some users report connectivity issues in certain environments",
            "Customer support can be slow to respond",
            "Accessories sold separately can get expensive"
        ],
        productInfo: {
            title: "Premium Wireless Headphones with Noise Cancellation",
            rating: 4.3,
            reviewCount: 1247,
            image: "https://via.placeholder.com/300x300/4a90e2/ffffff?text=Headphones"
        }
    },
    homeGoods: {
        aspects: {
            quality: { rating: 3.7, verdict: "Good", className: "good" },
            durability: { rating: 4.3, verdict: "Excellent", className: "excellent" },
            design: { rating: 4.5, verdict: "Excellent", className: "excellent" },
            price: { rating: 4.1, verdict: "Good", className: "good" },
            packaging: { rating: 3.2, verdict: "Average", className: "average" },
            performance: { rating: 3.9, verdict: "Good", className: "good" }
        },
        pros: [
            "Stylish design complements most home décor",
            "Durable construction that withstands daily use",
            "Great value for the price point",
            "Versatile functionality for various situations",
            "Easy to clean and maintain"
        ],
        cons: [
            "Assembly instructions could be clearer",
            "Some parts feel less sturdy than others",
            "Packaging doesn't protect all components adequately",
            "Limited size options available",
            "May not suit larger spaces"
        ],
        productInfo: {
            title: "Modern Coffee Table with Storage Compartment",
            rating: 4.0,
            reviewCount: 856,
            image: "https://via.placeholder.com/300x300/8bc34a/ffffff?text=Coffee+Table"
        }
    },
    fashion: {
        aspects: {
            quality: { rating: 3.6, verdict: "Good", className: "good" },
            durability: { rating: 2.8, verdict: "Average", className: "average" },
            design: { rating: 4.7, verdict: "Excellent", className: "excellent" },
            price: { rating: 4.2, verdict: "Excellent", className: "excellent" },
            packaging: { rating: 3.8, verdict: "Good", className: "good" },
            performance: { rating: 3.5, verdict: "Good", className: "good" }
        },
        pros: [
            "Trendy design that stands out from competitors",
            "Comfortable to wear for extended periods",
            "Excellent price-to-quality ratio",
            "Available in a wide range of sizes and colors",
            "Fast shipping and attractive packaging"
        ],
        cons: [
            "Fabric quality could be improved for longevity",
            "Some users report issues with stitching after multiple washes",
            "Sizing runs slightly smaller than standard measurements",
            "Colors may vary slightly from online images",
            "Limited seasonal availability for certain styles"
        ],
        productInfo: {
            title: "Casual Hooded Sweatshirt with Front Pocket",
            rating: 3.9,
            reviewCount: 2156,
            image: "https://via.placeholder.com/300x300/ff9800/ffffff?text=Hoodie"
        }
    },
    kitchen: {
        aspects: {
            quality: { rating: 4.4, verdict: "Excellent", className: "excellent" },
            durability: { rating: 4.6, verdict: "Excellent", className: "excellent" },
            design: { rating: 3.9, verdict: "Good", className: "good" },
            price: { rating: 3.0, verdict: "Average", className: "average" },
            packaging: { rating: 4.1, verdict: "Excellent", className: "excellent" },
            performance: { rating: 4.5, verdict: "Excellent", className: "excellent" }
        },
        pros: [
            "High-quality materials ensure long-term durability",
            "Excellent performance for both beginners and experienced cooks",
            "Easy to clean and dishwasher safe",
            "Well-designed ergonomic handle for comfortable grip",
            "Heats evenly with no hot spots"
        ],
        cons: [
            "Premium pricing compared to standard alternatives",
            "Heavier than some competitors' products",
            "Limited color selection",
            "Requires special care to maintain optimal condition",
            "Handle can get hot during extended use"
        ],
        productInfo: {
            title: "Professional 10-Piece Stainless Steel Cookware Set",
            rating: 4.5,
            reviewCount: 763,
            image: "https://via.placeholder.com/300x300/f44336/ffffff?text=Cookware"
        }
    },
    beauty: {
        aspects: {
            quality: { rating: 4.1, verdict: "Excellent", className: "excellent" },
            performance: { rating: 4.0, verdict: "Good", className: "good" },
            design: { rating: 4.5, verdict: "Excellent", className: "excellent" },
            price: { rating: 2.6, verdict: "Poor", className: "poor" },
            packaging: { rating: 4.7, verdict: "Excellent", className: "excellent" },
            durability: { rating: 3.7, verdict: "Good", className: "good" }
        },
        pros: [
            "Premium ingredients with visible results",
            "Luxurious texture and pleasant fragrance",
            "Beautiful packaging perfect for gifting",
            "Free from harmful chemicals and not tested on animals",
            "A little product goes a long way, lasting longer than expected"
        ],
        cons: [
            "High price point may be prohibitive for some buyers",
            "Results may take time to become noticeable",
            "Strong scent might not appeal to everyone",
            "Limited availability in physical stores",
            "Bottle design makes it difficult to use every last drop"
        ],
        productInfo: {
            title: "Advanced Anti-Aging Facial Serum with Vitamin C",
            rating: 4.1,
            reviewCount: 1892,
            image: "https://via.placeholder.com/300x300/9c27b0/ffffff?text=Serum"
        }
    }
};

// ===== Theme Management =====
// Check for saved theme preference or prefer-color-scheme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeSwitch.checked = true;
    } else if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        themeSwitch.checked = false;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-theme');
        themeSwitch.checked = true;
    }
}

// Toggle theme
function toggleTheme() {
    if (themeSwitch.checked) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    }
}

// ===== Input Handling =====
// Clear input field
function clearInput() {
    amazonUrlInput.value = '';
    validationMessage.textContent = '';
    amazonUrlInput.focus();
}

// Validate Amazon URL
function validateAmazonUrl(url) {
    if (!url.trim()) {
        return { valid: false, message: 'Please enter an Amazon product URL' };
    }

    // Basic URL validation
    try {
        const urlObj = new URL(url);

        // Check if it's an Amazon domain
        if (!urlObj.hostname.includes('amazon.')) {
            return { valid: false, message: 'Please enter a valid Amazon URL' };
        }

        return { valid: true };
    } catch (e) {
        return { valid: false, message: 'Please enter a valid URL' };
    }
}

// ===== Animation and Loading =====
// Simulate loading process
function simulateLoading() {
    const steps = [
        { message: 'Fetching reviews from Amazon...', progress: 15 },
        { message: 'Analyzing review sentiments...', progress: 40 },
        { message: 'Extracting key aspects...', progress: 65 },
        { message: 'Generating pros and cons...', progress: 85 },
        { message: 'Finalizing analysis...', progress: 95 }
    ];

    let currentStep = 0;

    loadingStatus.textContent = steps[0].message;
    progressBar.style.width = steps[0].progress + '%';

    const loadingInterval = setInterval(() => {
        currentStep++;

        if (currentStep < steps.length) {
            loadingStatus.textContent = steps[currentStep].message;
            progressBar.style.width = steps[currentStep].progress + '%';
        } else {
            clearInterval(loadingInterval);
            progressBar.style.width = '100%';

            // Complete loading and show results
            setTimeout(() => {
                loadingSection.classList.add('hidden');
                resultsSection.classList.remove('hidden');
                window.scrollTo({ top: resultsSection.offsetTop - 80, behavior: 'smooth' });
                generateResults();
            }, 1200);
        }
    }, 1500);
}

// ===== Results Generation =====
// Create aspect card element
function createAspectCard(aspect, data) {
    const card = document.createElement('div');
    card.className = `aspect-card ${data.className}`;

    // Get appropriate icon for each aspect
    let icon;
    switch (aspect) {
        case 'quality':
            icon = 'fa-gem';
            break;
        case 'durability':
            icon = 'fa-shield-alt';
            break;
        case 'performance':
            icon = 'fa-tachometer-alt';
            break;
        case 'design':
            icon = 'fa-paint-brush';
            break;
        case 'price':
            icon = 'fa-tag';
            break;
        case 'packaging':
            icon = 'fa-box';
            break;
        default:
            icon = 'fa-star';
    }

    card.innerHTML = `
        <div class="aspect-name">
            <i class="fas ${icon}"></i>
            ${aspect.charAt(0).toUpperCase() + aspect.slice(1)}
        </div>
        <div class="aspect-rating">
            <div class="rating-bar">
                <div class="rating-fill"></div>
            </div>
            <div class="rating-text">
                <span>Rating</span>
                <span class="rating-score">${data.rating}/5</span>
            </div>
        </div>
        <div class="verdict">${data.verdict}</div>
    `;

    return card;
}

// Generate list item with animation delay
function createListItem(text, index) {
    const li = document.createElement('li');
    li.textContent = text;
    li.style.animationDelay = `${index * 0.15}s`;
    return li;
}

// Generate product information
function generateProductInfo(productData) {
    // Product image with error handling
    productImage.innerHTML = `
        <img src="${productData.image}" 
             alt="${productData.title}" 
             onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'100%\\' height=\\'100%\\' viewBox=\\'0 0 24 24\\'><path fill=\\'%23cccccc\\' d=\\'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z\\'></path></svg>';"
        >
    `;

    // Product title with typewriter effect
    typeWriter(productTitle, productData.title, 0, 50);

    // Product rating stars
    const fullStars = Math.floor(productData.rating);
    const hasHalfStar = productData.rating % 1 >= 0.5;
    let starsHtml = '';

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<i class="fas fa-star star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            starsHtml += '<i class="fas fa-star-half-alt star"></i>';
        } else {
            starsHtml += '<i class="far fa-star star"></i>';
        }
    }

    productRating.innerHTML = starsHtml + ` <span>${productData.rating}</span>`;

    // Review count
    reviewCount.textContent = `Based on ${productData.reviewCount.toLocaleString()} reviews`;
}

// Animate rating bars
function animateRatingBars() {
    const ratingFills = document.querySelectorAll('.rating-fill');

    ratingFills.forEach((fill) => {
        const card = fill.closest('.aspect-card');
        const aspectName = card.querySelector('.aspect-name').textContent.trim().toLowerCase();
        const rating = parseFloat(card.querySelector('.rating-score').textContent);
        const percentage = (rating / 5) * 100;

        setTimeout(() => {
            fill.style.width = `${percentage}%`;
        }, 100);
    });
}

// Typewriter effect for titles
function typeWriter(element, text, index, speed) {
    if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(() => typeWriter(element, text, index, speed), speed);
    }
}

// Main results generation
function generateResults() {
    // Clear previous results
    aspectCards.innerHTML = '';
    prosList.innerHTML = '';
    consList.innerHTML = '';

    // Get random product category
    const categories = Object.keys(productCategories);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const productData = productCategories[randomCategory];

    // Generate product info
    generateProductInfo(productData.productInfo);

    // Generate aspect cards with staggered animation
    let cardIndex = 0;
    for (const aspect in productData.aspects) {
        const card = createAspectCard(aspect, productData.aspects[aspect]);
        aspectCards.appendChild(card);

        // Staggered animation for cards
        setTimeout(() => {
            card.classList.add('animate');
        }, 200 * cardIndex);

        cardIndex++;
    }

    // Animate rating bars after cards are displayed
    setTimeout(animateRatingBars, 1000);

    // Generate pros and cons with staggered animation
    productData.pros.forEach((pro, index) => {
        const li = createListItem(pro, index);
        prosList.appendChild(li);

        setTimeout(() => {
            li.classList.add('animate');
        }, 1200 + (index * 200));
    });

    productData.cons.forEach((con, index) => {
        const li = createListItem(con, index);
        consList.appendChild(li);

        setTimeout(() => {
            li.classList.add('animate');
        }, 1200 + (index * 200));
    });
}

// ===== Main Actions =====
// Handle Summarize button click
function handleSummarize() {
    const url = amazonUrlInput.value;
    const validation = validateAmazonUrl(url);

    if (validation.valid) {
        validationMessage.textContent = '';
        loadingSection.classList.remove('hidden');
        resultsSection.classList.add('hidden');
        window.scrollTo({ top: loadingSection.offsetTop - 100, behavior: 'smooth' });
        simulateLoading();
    } else {
        validationMessage.textContent = validation.message;
    }
}

// Reset the application
function resetApp() {
    amazonUrlInput.value = '';
    validationMessage.textContent = '';
    loadingSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Event Listeners =====
document.addEventListener('DOMContentLoaded', () => {
    // First, check if we're on a mobile device
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    // Throttling function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Apply saved theme or system preference
    initTheme();

    // Animate the title with optimized performance for mobile
    const title = titleElement.textContent;
    titleElement.innerHTML = '';

    // Use shorter typing delay on mobile for better UX
    const typingSpeed = isMobile ? 40 : 70;
    typeWriter(titleElement, title, 0, typingSpeed);

    // Theme toggle
    themeSwitch.addEventListener('change', toggleTheme);

    // Input handling
    clearInputBtn.addEventListener('click', clearInput);
    amazonUrlInput.addEventListener('input', () => {
        validationMessage.textContent = '';
    });

    // Main actions with touch support
    summarizeBtn.addEventListener('click', handleSummarize);
    resetBtn.addEventListener('click', resetApp);

    // Add touch events for mobile devices
    if (isMobile) {
        summarizeBtn.addEventListener('touchend', handleSummarize);
        resetBtn.addEventListener('touchend', resetApp);
    }

    // Enter key to submit
    amazonUrlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSummarize();
        }
    });

    // About This Tool section functionality
    const startUsingBtn = document.querySelector('.start-using .gradient-btn');
    if (startUsingBtn) {
        const handleStartUsingClick = function (e) {
            e.preventDefault();
            const inputSection = document.getElementById('input-section');
            if (inputSection) {
                inputSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Focus on input field after scrolling
                setTimeout(() => {
                    const urlInput = document.getElementById('amazon-url');
                    if (urlInput) {
                        urlInput.focus();
                    }
                }, 800);
            }
        };

        startUsingBtn.addEventListener('click', handleStartUsingClick);
        if (isMobile) {
            startUsingBtn.addEventListener('touchend', handleStartUsingClick);
        }
    }

    // Throttled scroll event for better performance on mobile
    const throttledAnimateOnScroll = throttle(animateOnScroll, 200);

    // Ensure animations play when elements come into view
    function animateOnScroll() {
        // Elements to check
        const elementsToAnimate = [
            document.getElementById('about-tool'),
            document.querySelectorAll('.feature-item'),
            document.querySelectorAll('.keyword-tag'),
            document.querySelectorAll('.step-item'),
            document.querySelector('.pro-tip'),
            document.querySelector('.start-using')
        ];

        // Check each element
        elementsToAnimate.forEach(elements => {
            if (!elements) return;

            // Handle both single elements and NodeLists
            if (elements instanceof NodeList) {
                elements.forEach(el => checkAndAnimate(el));
            } else {
                checkAndAnimate(elements);
            }
        });

        function checkAndAnimate(element) {
            if (!element) return;

            const elementTop = element.getBoundingClientRect().top;
            // Adjust the visibility threshold for mobile
            const elementVisible = isMobile ? 100 : 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('is-visible');
            }
        }
    }

    // Run on load and scroll with optimized handling
    window.addEventListener('scroll', throttledAnimateOnScroll);
    animateOnScroll(); // Run once on load

    // CTA section scroll functionality with touch support
    const ctaButtons = document.querySelectorAll('.cta-btn.primary');
    ctaButtons.forEach(button => {
        const handleCtaClick = function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const targetSection = document.querySelector(href);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Focus on input field after scrolling
                if (href === '#input-section') {
                    setTimeout(() => {
                        amazonUrlInput.focus();
                    }, 800);
                }
            }
        };

        button.addEventListener('click', handleCtaClick);
        if (isMobile) {
            button.addEventListener('touchend', handleCtaClick);
        }
    });

    // Animate CTA section elements when they come into view
    const ctaSection = document.getElementById('cta-section');
    if (ctaSection) {
        // Add the CTA section to elements to animate on scroll
        const ctaElements = [
            ctaSection.querySelector('.cta-icon'),
            ctaSection.querySelector('.cta-content h2'),
            ctaSection.querySelector('.cta-content p'),
            ctaSection.querySelector('.cta-buttons')
        ];

        // Throttled for better performance
        const throttledAnimateCTAElements = throttle(animateCTAElements, 200);

        function animateCTAElements() {
            const ctaTop = ctaSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            // Adjusted threshold for mobile
            const threshold = isMobile ? 100 : 150;

            if (ctaTop < windowHeight - threshold) {
                ctaElements.forEach((el, index) => {
                    if (el) {
                        // Shorter delay for mobile
                        const delay = isMobile ? index * 150 : index * 200;
                        setTimeout(() => {
                            el.classList.add('animate-in');
                        }, delay);
                    }
                });

                // Animate floating cards with staggered delay
                const floatCards = ctaSection.querySelectorAll('.float-card');
                floatCards.forEach((card, index) => {
                    // Optimized timing for mobile
                    const delay = isMobile ? 600 + (index * 200) : 800 + (index * 300);
                    setTimeout(() => {
                        card.classList.add('show');
                    }, delay);
                });

                // Remove scroll listener once animated to improve performance
                window.removeEventListener('scroll', throttledAnimateCTAElements);
            }
        }

        // Initial check and add scroll listener
        animateCTAElements();
        window.addEventListener('scroll', throttledAnimateCTAElements);
    }

    // Handle orientation changes on mobile
    if (isMobile) {
        window.addEventListener('orientationchange', function () {
            // Small delay to allow orientation to complete
            setTimeout(() => {
                // Re-check visible animations
                animateOnScroll();

                // Readjust any dynamic positioning
                if (ctaSection) {
                    animateCTAElements();
                }
            }, 300);
        });
    }

    // Optimize for mobile performance by disabling some heavy animations
    if (isMobile) {
        // Use simpler animations for better performance
        document.body.classList.add('mobile-optimized');
    }

    // Functionality for the Paste URL button
    const pasteUrlBtn = document.getElementById('paste-url');

    // Improve paste button functionality for mobile
    enhancePasteButton();

    // Helper function to show messages to the user
    function showMessage(message, type = 'info') {
        // Check if message container exists, if not create one
        let messageContainer = document.getElementById('message-container');
        if (!messageContainer) {
            messageContainer = document.createElement('div');
            messageContainer.id = 'message-container';
            document.querySelector('.url-input-container').insertAdjacentElement('afterend', messageContainer);
        }

        const messageElement = document.createElement('div');
        messageElement.className = `message ${type}`;
        messageElement.textContent = message;

        messageContainer.appendChild(messageElement);

        // Remove the message after 3 seconds
        setTimeout(() => {
            messageElement.classList.add('fade-out');
            setTimeout(() => {
                messageElement.remove();
                if (messageContainer.children.length === 0) {
                    messageContainer.remove();
                }
            }, 500);
        }, 3000);
    }

    // Function to validate the URL
    function validateUrl() {
        const urlInput = document.getElementById('product-url');
        const submitBtn = document.getElementById('submit-btn');

        if (urlInput.value.includes('amazon.com')) {
            urlInput.classList.remove('invalid');
            urlInput.classList.add('valid');
            submitBtn.disabled = false;
        } else {
            urlInput.classList.remove('valid');
            urlInput.classList.add('invalid');
            submitBtn.disabled = true;
        }
    }

    // Add validation on input
    document.getElementById('product-url').addEventListener('input', validateUrl);

    // Optimize for mobile devices
    optimizeForMobile();
});

// ===== Mobile Responsiveness Enhancements =====
function optimizeForMobile() {
    // Detect if it's a mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (isMobile || isTouch) {
        document.body.classList.add('mobile-optimized');

        // Add touch-specific event listeners
        const allButtons = document.querySelectorAll('button, .aspect-card, .feature-badge, .keyword-tag, .cta-btn');
        allButtons.forEach(btn => {
            btn.addEventListener('touchstart', function () {
                this.classList.add('touch-active');
            });
            btn.addEventListener('touchend', function () {
                this.classList.remove('touch-active');
                // Add slight delay before removing class to ensure the visual feedback is seen
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 100);
            });
        });

        // Handle orientation changes
        window.addEventListener('orientationchange', handleOrientationChange);
    }

    // Adjust elements on viewport height change (for mobile browsers with collapsing address bars)
    let lastVh = window.innerHeight;
    window.addEventListener('resize', () => {
        // Only execute if the height actually changed significantly
        if (Math.abs(lastVh - window.innerHeight) > 100) {
            lastVh = window.innerHeight;
            // Set CSS variable for consistent heights
            document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
        }
    });

    // Set initial viewport height
    document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
}

function handleOrientationChange() {
    // Add a class during orientation change to prevent unwanted animations
    document.body.classList.add('orientation-change');

    // Remove the class after orientation change is complete
    setTimeout(() => {
        document.body.classList.remove('orientation-change');

        // Recalculate viewport height after orientation change
        document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);

        // Adjust floating elements position for new orientation
        const floatingElements = document.querySelectorAll('.floating-element, .float-card');
        floatingElements.forEach(elem => {
            // Reset position then re-apply
            elem.style.transform = 'none';
            // Trigger reflow
            void elem.offsetWidth;
            // Remove style to let CSS take over
            elem.removeAttribute('style');
        });
    }, 300);
}

// Improve scroll performance
function optimizeScrolling() {
    // Detect scroll direction and speed
    let lastScrollTop = 0;
    let scrollDirection = 'down';
    let scrollSpeed = 0;

    window.addEventListener('scroll', function () {
        const st = window.pageYOffset || document.documentElement.scrollTop;
        scrollDirection = st > lastScrollTop ? 'down' : 'up';
        scrollSpeed = Math.abs(st - lastScrollTop);
        lastScrollTop = st <= 0 ? 0 : st; // For Mobile or negative scrolling

        // If scrolling fast, add a class to reduce animations
        if (scrollSpeed > 20) {
            document.body.classList.add('fast-scrolling');
        } else {
            document.body.classList.remove('fast-scrolling');
        }
    }, { passive: true });
}

// Improve paste button functionality for mobile
function enhancePasteButton() {
    const pasteButton = document.getElementById('paste-url');
    const amazonUrlInput = document.getElementById('amazon-url');
    const validationMessage = document.getElementById('validation-message');

    if (pasteButton && amazonUrlInput) {
        pasteButton.addEventListener('click', async function (e) {
            e.preventDefault(); // Prevent any default behavior

            // Add visual feedback before attempting to access clipboard
            pasteButton.classList.add('loading');

            // Clear any previous validation messages
            if (validationMessage) {
                validationMessage.textContent = '';
                validationMessage.className = '';
            }

            try {
                // Try to read from clipboard using the Clipboard API
                const text = await navigator.clipboard.readText();

                // Update input value
                amazonUrlInput.value = text;
                amazonUrlInput.focus();

                // Show success indicator
                pasteButton.classList.remove('loading');
                pasteButton.classList.add('success');

                // Remove success indicator after a delay
                setTimeout(() => {
                    pasteButton.classList.remove('success');
                }, 1000);

                // Validate URL format after pasting
                const urlPattern = /amazon\.[a-z.]{2,}\/[^\s]+/i;
                if (!urlPattern.test(text)) {
                    // Show a warning but still allow the pasted content
                    if (validationMessage) {
                        validationMessage.textContent = 'This doesn\'t look like an Amazon URL. Please verify.';
                        validationMessage.className = 'warning';
                    }
                }
            } catch (err) {
                console.error('Clipboard access failed:', err);

                // Remove loading state and show error indicator
                pasteButton.classList.remove('loading');
                pasteButton.classList.add('error');

                // Determine error message based on error type
                let errorMessage = 'Clipboard access denied. Please paste manually.';

                // iOS and some mobile browsers have restricted clipboard access
                if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
                    errorMessage = 'iOS requires manual paste. Tap input and paste.';
                }

                // Show error message
                if (validationMessage) {
                    validationMessage.textContent = errorMessage;
                    validationMessage.className = 'error';
                }

                // Focus input to help user paste manually
                amazonUrlInput.focus();

                // Remove error indicator after delay
                setTimeout(() => {
                    pasteButton.classList.remove('error');
                }, 1500);

                // Clear error message after longer delay
                setTimeout(() => {
                    if (validationMessage) {
                        validationMessage.textContent = '';
                        validationMessage.className = '';
                    }
                }, 5000);
            }
        });

        // Add touch feedback
        if ('ontouchstart' in window) {
            pasteButton.addEventListener('touchstart', function () {
                this.classList.add('touch-active');
            });

            pasteButton.addEventListener('touchend', function () {
                this.classList.remove('touch-active');
            });
        }
    }
}

// Initialize all mobile optimizations
document.addEventListener('DOMContentLoaded', function () {
    // Wait a bit for everything to load
    setTimeout(() => {
        optimizeForMobile();
        optimizeScrolling();
        enhancePasteButton();
    }, 100);
}); 