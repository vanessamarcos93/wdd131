// Hamburger Menu

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {

    menuButton.addEventListener("click", function () {

        mainNav.classList.toggle("active");

        const isOpen = mainNav.classList.contains("active");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

}

// QUOTE REQUEST FORM

const quoteForm = document.querySelector("#quote-form");
const formMessage = document.querySelector("#form-message");

if (quoteForm && formMessage) {

    quoteForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form information

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const phone = document.querySelector("#phone").value.trim();
        const service = document.querySelector("#service").value;
        const message = document.querySelector("#message").value.trim();

        // Check that the required information is available

        if (name === "" || email === "" || phone === "" || service === "") {

            formMessage.textContent = "Please complete all required fields.";

            return;
        }

        // Create a quote request object

        const quoteRequest = {
            name: name,
            email: email,
            phone: phone,
            service: service,
            message: message
        };

        // Display confirmation message

        showConfirmation(quoteRequest);

        // Clear the form

        quoteForm.reset();

    });

}


// DISPLAY CONFIRMATION MESSAGE

function showConfirmation(request) {

    const serviceName = document.querySelector("#service").selectedOptions[0].text;

    formMessage.textContent = `Thank you, ${request.name}! Your request for ${serviceName} has been prepared. We will contact you soon.`;

}

// SERVICES ARRAY

const services = [
    {
        name: "Specialized Training",
        icon: "📚",
        description: "We use interactive teaching methods that transform training into an effective learning experience.",
        available: true
    },
    {
        name: "Management Systems",
        icon: "⚙️",
        description: "We organize your management processes and promote long-term sustainability.",
        available: true
    },
    {
        name: "Occupational Monitoring",
        icon: "🩺",
        description: "We measure workplace conditions to prevent risks and support informed decisions.",
        available: true
    },
    {
        name: "Business Qualification",
        icon: "📋",
        description: "We guide and support your qualification process to help your company become an approved supplier or contractor.",
        available: true
    },
    {
        name: "Safety and Wellness Campaigns",
        icon: "💡",
        description: "We promote a preventive culture through occupational safety campaigns and mindfulness activities that support workplace health and well-being.",
        available: true
    },
    {
        name: "Other Services",
        icon: "🛡️",
        items: [
            "MINTRA and Internal Audits",
            "Medical Surveillance",
            "Risk Prevention Specialists"
        ],
        available: true
    }
];


// FILTER AVAILABLE SERVICES

const availableServices = services.filter(function(service) {
    return service.available === true;
});


// DISPLAY SERVICES

function displayServices(serviceList) {

    const servicesContainer = document.querySelector("#services-list");

    if (servicesContainer) {

        servicesContainer.innerHTML = serviceList.map(function(service) {

            let serviceContent = "";

            if (service.description) {
                serviceContent = `<p>${service.description}</p>`;
            } else {
                serviceContent = `
                    <ul>
                        ${service.items.map(function(item) {
                            return `<li>${item}</li>`;
                        }).join("")}
                    </ul>
                `;
            }

            return `
                <article class="service-card">
                    <div class="service-icon">
                        ${service.icon}
                    </div>

                    <h3>${service.name}</h3>

                    ${serviceContent}

                    <a href="#contact">Learn More</a>
                </article>
            `;

        }).join("");

    }

}

displayServices(availableServices);


// REMEMBER SELECTED SERVICE WITH LOCAL STORAGE

const serviceSelect = document.querySelector("#service");

if (serviceSelect) {

    // Get the previously selected service
    const savedService = localStorage.getItem("selectedService");

    // Restore the selection
    if (savedService) {
        serviceSelect.value = savedService;
    }

    // Save the selection when the visitor changes it
    serviceSelect.addEventListener("change", function() {

        localStorage.setItem("selectedService", serviceSelect.value);

    });

}

// GALLERY FILTER

const filterButtons = document.querySelectorAll(".filter-button");
const gallerySections = document.querySelectorAll(".gallery-section");
const galleryCounter = document.querySelector("#gallery-counter");
const allGallery = document.querySelector("#all-gallery");

// Save the original images
const allImages = [];

gallerySections.forEach(function(section) {

    const images = section.querySelectorAll("img");

    images.forEach(function(image) {
        allImages.push({
            image: image,
            category: section.dataset.category
        });
    });

});


// FILTER GALLERY

function filterGallery(category) {

    

    let visibleImages = 0;

    if (category === "all") {

        allGallery.style.display = "grid";
        allGallery.innerHTML = "";

        gallerySections.forEach(function(section) {
            section.style.display = "none";
        });

        allImages.forEach(function(item) {
            allGallery.appendChild(item.image);
            visibleImages++;
        });

    } else {

        allGallery.style.display = "none";

        gallerySections.forEach(function(section) {

            const sectionCategory = section.dataset.category;
            const heading = section.querySelector(".gallery-heading");

            if (category === sectionCategory) {

                section.style.display = "block";
                heading.style.display = "block";

                const sectionGrid = section.querySelector(".gallery-grid");
                sectionGrid.innerHTML = "";

                allImages.forEach(function(item) {

                    if (item.category === category) {
                        sectionGrid.appendChild(item.image);
                        visibleImages++;
                    }

                });

            } else {

                section.style.display = "none";

            }

        });

    }

    galleryCounter.textContent = `Showing ${visibleImages} photos`;

}


// FILTER BUTTON EVENTS

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;

        filterGallery(selectedCategory);

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// SHOW ALL PHOTOS WHEN THE PAGE LOADS

filterGallery("all");



// IMAGE VIEWER

const imageViewer = document.querySelector("#image-viewer");
const viewerImage = document.querySelector("#viewer-image");
const imageDescription = document.querySelector("#image-description");

const closeViewer = document.querySelector("#close-viewer");
const previousImage = document.querySelector("#previous-image");
const nextImage = document.querySelector("#next-image");

let currentImages = allImages;
let currentImageIndex = 0;

// OPEN IMAGE VIEWER

function openViewer(index) {
    currentImageIndex = index;

    const selectedImage = currentImages[currentImageIndex].image;

    viewerImage.src = selectedImage.src;
    viewerImage.alt = selectedImage.alt;
    imageDescription.textContent = selectedImage.alt;

    imageViewer.classList.add("active");
}

// SHOW NEXT IMAGE

function showNextImage() {
    currentImageIndex++;

    if (currentImageIndex >= currentImages.length) {
        currentImageIndex = 0;
    }

    openViewer(currentImageIndex);
}

// SHOW PREVIOUS IMAGE

function showPreviousImage() {
    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = currentImages.length - 1;
    }

    openViewer(currentImageIndex);
}

// CLOSE IMAGE VIEWER

function closeImageViewer() {
    imageViewer.classList.remove("active");
}

// IMAGE CLICK EVENTS

allImages.forEach(function(item) {
    item.image.addEventListener("click", function() {
        const imageIndex = currentImages.findIndex(function(currentItem) {
            return currentItem.image === item.image;
        });

        if (imageIndex !== -1) {
            openViewer(imageIndex);
        }
    });
});

// BUTTON EVENTS

closeViewer.addEventListener("click", closeImageViewer);
nextImage.addEventListener("click", showNextImage);
previousImage.addEventListener("click", showPreviousImage);

// KEYBOARD EVENTS

document.addEventListener("keydown", function(event) {
    if (imageViewer.classList.contains("active")) {
        if (event.key === "Escape") {
            closeImageViewer();
        }

        if (event.key === "ArrowRight") {
            showNextImage();
        }

        if (event.key === "ArrowLeft") {
            showPreviousImage();
        }
    }
});