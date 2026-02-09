// API Base URL
const API_URL = 'http://localhost:8080/api';

// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active section
        const section = btn.dataset.section;
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(`${section}-section`).classList.add('active');

        // Load data for the section
        if (section === 'properties') loadProperties();
        else if (section === 'realtors') loadRealtors();
        else if (section === 'agencies') loadAgencies();
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProperties();
    loadAgenciesForSelect();
    loadRealtorsForSelect();
});

// ========== PROPERTIES ==========

async function loadProperties() {
    const container = document.getElementById('properties-list');
    container.innerHTML = '<div class="loading">Loading properties...</div>';

    try {
        const response = await fetch(`${API_URL}/properties`);
        const properties = await response.json();

        if (properties.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No properties found</h3><p>Add your first property to get started</p></div>';
            return;
        }

        container.innerHTML = properties.map(property => `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${property.title}</h3>
                    <span class="card-badge badge-${property.status.toLowerCase()}">${property.status}</span>
                </div>
                
                <div class="card-price">$${Number(property.price).toLocaleString()}</div>
                
                <div class="card-info">
                    <div class="info-item">🛏️ <strong>${property.bedrooms}</strong> Beds</div>
                    <div class="info-item">🛁 <strong>${property.bathrooms}</strong> Baths</div>
                    <div class="info-item">📏 <strong>${property.squareFeet}</strong> sqft</div>
                    <div class="info-item">🏠 <strong>${property.propertyType}</strong></div>
                </div>

                <div class="card-description">
                    📍 ${property.address}, ${property.city}, ${property.state} ${property.zipCode}
                </div>

                ${property.description ? `<div class="card-description">${property.description.substring(0, 100)}${property.description.length > 100 ? '...' : ''}</div>` : ''}

                <div class="property-features">
                    ${property.yearBuilt ? `<span class="feature-tag">Built: ${property.yearBuilt}</span>` : ''}
                    ${property.parkingSpaces ? `<span class="feature-tag">🚗 ${property.parkingSpaces} Parking</span>` : ''}
                    ${property.hasGarden ? '<span class="feature-tag">🌳 Garden</span>' : ''}
                    ${property.hasPool ? '<span class="feature-tag">🏊 Pool</span>' : ''}
                </div>

                <div class="card-footer">
                    <button class="btn btn-sm btn-primary" onclick="editProperty(${property.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProperty(${property.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<div class="empty-state"><h3>Error loading properties</h3><p>' + error.message + '</p></div>';
    }
}

async function searchProperties() {
    const city = document.getElementById('filterCity').value;
    const type = document.getElementById('filterType').value;
    const minPrice = document.getElementById('filterMinPrice').value;
    const maxPrice = document.getElementById('filterMaxPrice').value;
    const bedrooms = document.getElementById('filterBedrooms').value;

    let url = `${API_URL}/properties/search?`;
    const params = [];
    
    if (city) params.push(`city=${encodeURIComponent(city)}`);
    if (type) params.push(`propertyType=${type}`);
    if (minPrice) params.push(`minPrice=${minPrice}`);
    if (maxPrice) params.push(`maxPrice=${maxPrice}`);
    if (bedrooms) params.push(`minBedrooms=${bedrooms}`);

    url += params.join('&');

    const container = document.getElementById('properties-list');
    container.innerHTML = '<div class="loading">Searching...</div>';

    try {
        const response = await fetch(url);
        const properties = await response.json();

        if (properties.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No properties found</h3><p>Try adjusting your search criteria</p></div>';
            return;
        }

        container.innerHTML = properties.map(property => `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${property.title}</h3>
                    <span class="card-badge badge-${property.status.toLowerCase()}">${property.status}</span>
                </div>
                
                <div class="card-price">$${Number(property.price).toLocaleString()}</div>
                
                <div class="card-info">
                    <div class="info-item">🛏️ <strong>${property.bedrooms}</strong> Beds</div>
                    <div class="info-item">🛁 <strong>${property.bathrooms}</strong> Baths</div>
                    <div class="info-item">📏 <strong>${property.squareFeet}</strong> sqft</div>
                    <div class="info-item">🏠 <strong>${property.propertyType}</strong></div>
                </div>

                <div class="card-description">
                    📍 ${property.address}, ${property.city}, ${property.state} ${property.zipCode}
                </div>

                <div class="card-footer">
                    <button class="btn btn-sm btn-primary" onclick="editProperty(${property.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProperty(${property.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<div class="empty-state"><h3>Error searching properties</h3><p>' + error.message + '</p></div>';
    }
}

function showAddPropertyModal() {
    document.getElementById('propertyModalTitle').textContent = 'Add Property';
    document.getElementById('propertyForm').reset();
    document.getElementById('propertyId').value = '';
    document.getElementById('propertyModal').classList.add('active');
}

async function editProperty(id) {
    try {
        const response = await fetch(`${API_URL}/properties/${id}`);
        const property = await response.json();

        document.getElementById('propertyModalTitle').textContent = 'Edit Property';
        document.getElementById('propertyId').value = property.id;
        document.getElementById('propertyTitle').value = property.title;
        document.getElementById('propertyDescription').value = property.description || '';
        document.getElementById('propertyAddress').value = property.address;
        document.getElementById('propertyCity').value = property.city;
        document.getElementById('propertyState').value = property.state;
        document.getElementById('propertyZipCode').value = property.zipCode;
        document.getElementById('propertyPrice').value = property.price;
        document.getElementById('propertyBedrooms').value = property.bedrooms;
        document.getElementById('propertyBathrooms').value = property.bathrooms;
        document.getElementById('propertySquareFeet').value = property.squareFeet;
        document.getElementById('propertyType').value = property.propertyType;
        document.getElementById('propertyStatus').value = property.status;
        document.getElementById('propertyYearBuilt').value = property.yearBuilt || '';
        document.getElementById('propertyParkingSpaces').value = property.parkingSpaces || '';
        document.getElementById('propertyHasGarden').checked = property.hasGarden || false;
        document.getElementById('propertyHasPool').checked = property.hasPool || false;
        document.getElementById('propertyRealtor').value = property.realtor?.id || '';
        document.getElementById('propertyAgency').value = property.agency?.id || '';

        document.getElementById('propertyModal').classList.add('active');
    } catch (error) {
        alert('Error loading property: ' + error.message);
    }
}

async function saveProperty(event) {
    event.preventDefault();

    const id = document.getElementById('propertyId').value;
    const propertyData = {
        title: document.getElementById('propertyTitle').value,
        description: document.getElementById('propertyDescription').value,
        address: document.getElementById('propertyAddress').value,
        city: document.getElementById('propertyCity').value,
        state: document.getElementById('propertyState').value,
        zipCode: document.getElementById('propertyZipCode').value,
        price: parseFloat(document.getElementById('propertyPrice').value),
        bedrooms: parseInt(document.getElementById('propertyBedrooms').value),
        bathrooms: parseInt(document.getElementById('propertyBathrooms').value),
        squareFeet: parseFloat(document.getElementById('propertySquareFeet').value),
        propertyType: document.getElementById('propertyType').value,
        status: document.getElementById('propertyStatus').value,
        yearBuilt: parseInt(document.getElementById('propertyYearBuilt').value) || null,
        parkingSpaces: parseInt(document.getElementById('propertyParkingSpaces').value) || null,
        hasGarden: document.getElementById('propertyHasGarden').checked,
        hasPool: document.getElementById('propertyHasPool').checked,
        realtor: { id: parseInt(document.getElementById('propertyRealtor').value) },
        agency: { id: parseInt(document.getElementById('propertyAgency').value) }
    };

    try {
        const url = id ? `${API_URL}/properties/${id}` : `${API_URL}/properties`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(propertyData)
        });

        if (response.ok) {
            closeModal('propertyModal');
            loadProperties();
        } else {
            const error = await response.json();
            alert('Error: ' + error.message);
        }
    } catch (error) {
        alert('Error saving property: ' + error.message);
    }
}

async function deleteProperty(id) {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
        const response = await fetch(`${API_URL}/properties/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadProperties();
        } else {
            alert('Error deleting property');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

// ========== REALTORS ==========

async function loadRealtors() {
    const container = document.getElementById('realtors-list');
    container.innerHTML = '<div class="loading">Loading realtors...</div>';

    try {
        const response = await fetch(`${API_URL}/realtors`);
        const realtors = await response.json();

        if (realtors.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No realtors found</h3><p>Add your first realtor to get started</p></div>';
            return;
        }

        container.innerHTML = realtors.map(realtor => `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${realtor.firstName} ${realtor.lastName}</h3>
                    <span class="card-badge badge-${realtor.active ? 'active' : 'inactive'}">
                        ${realtor.active ? 'Active' : 'Inactive'}
                    </span>
                </div>

                <div class="contact-info">
                    <p>📧 ${realtor.email}</p>
                    <p>📱 ${realtor.phone}</p>
                    <p>🏢 License: ${realtor.licenseNumber}</p>
                    ${realtor.specialization ? `<p>🎯 ${realtor.specialization}</p>` : ''}
                </div>

                ${realtor.bio ? `<div class="card-description">${realtor.bio.substring(0, 120)}${realtor.bio.length > 120 ? '...' : ''}</div>` : ''}

                <div class="stats">
                    <div class="stat-item">
                        <div class="stat-value">${realtor.yearsOfExperience || 0}</div>
                        <div class="stat-label">Years Experience</div>
                    </div>
                </div>

                <div class="card-footer">
                    <button class="btn btn-sm btn-primary" onclick="editRealtor(${realtor.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteRealtor(${realtor.id})">Delete</button>
                    ${realtor.active ? 
                        `<button class="btn btn-sm btn-secondary" onclick="toggleRealtorStatus(${realtor.id}, false)">Deactivate</button>` :
                        `<button class="btn btn-sm btn-success" onclick="toggleRealtorStatus(${realtor.id}, true)">Activate</button>`
                    }
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<div class="empty-state"><h3>Error loading realtors</h3><p>' + error.message + '</p></div>';
    }
}

async function filterRealtors() {
    const agencyId = document.getElementById('filterRealtorAgency').value;
    const active = document.getElementById('filterRealtorStatus').value;

    let url = `${API_URL}/realtors`;
    
    if (agencyId) {
        url = `${API_URL}/realtors/agency/${agencyId}`;
    } else if (active === 'true') {
        url = `${API_URL}/realtors/active`;
    }

    const container = document.getElementById('realtors-list');
    container.innerHTML = '<div class="loading">Filtering...</div>';

    try {
        const response = await fetch(url);
        let realtors = await response.json();

        // Additional filtering if needed
        if (active && agencyId) {
            realtors = realtors.filter(r => r.active === (active === 'true'));
        }

        if (realtors.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No realtors found</h3></div>';
            return;
        }

        container.innerHTML = realtors.map(realtor => `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${realtor.firstName} ${realtor.lastName}</h3>
                    <span class="card-badge badge-${realtor.active ? 'active' : 'inactive'}">
                        ${realtor.active ? 'Active' : 'Inactive'}
                    </span>
                </div>

                <div class="contact-info">
                    <p>📧 ${realtor.email}</p>
                    <p>📱 ${realtor.phone}</p>
                    <p>🏢 License: ${realtor.licenseNumber}</p>
                </div>

                <div class="card-footer">
                    <button class="btn btn-sm btn-primary" onclick="editRealtor(${realtor.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteRealtor(${realtor.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<div class="empty-state"><h3>Error filtering realtors</h3><p>' + error.message + '</p></div>';
    }
}

function showAddRealtorModal() {
    document.getElementById('realtorModalTitle').textContent = 'Add Realtor';
    document.getElementById('realtorForm').reset();
    document.getElementById('realtorId').value = '';
    document.getElementById('realtorActive').checked = true;
    document.getElementById('realtorModal').classList.add('active');
}

async function editRealtor(id) {
    try {
        const response = await fetch(`${API_URL}/realtors/${id}`);
        const realtor = await response.json();

        document.getElementById('realtorModalTitle').textContent = 'Edit Realtor';
        document.getElementById('realtorId').value = realtor.id;
        document.getElementById('realtorFirstName').value = realtor.firstName;
        document.getElementById('realtorLastName').value = realtor.lastName;
        document.getElementById('realtorEmail').value = realtor.email;
        document.getElementById('realtorPhone').value = realtor.phone;
        document.getElementById('realtorLicenseNumber').value = realtor.licenseNumber;
        document.getElementById('realtorYearsOfExperience').value = realtor.yearsOfExperience || '';
        document.getElementById('realtorSpecialization').value = realtor.specialization || '';
        document.getElementById('realtorBio').value = realtor.bio || '';
        document.getElementById('realtorAgency').value = realtor.agency?.id || '';
        document.getElementById('realtorActive').checked = realtor.active;

        document.getElementById('realtorModal').classList.add('active');
    } catch (error) {
        alert('Error loading realtor: ' + error.message);
    }
}

async function saveRealtor(event) {
    event.preventDefault();

    const id = document.getElementById('realtorId').value;
    const realtorData = {
        firstName: document.getElementById('realtorFirstName').value,
        lastName: document.getElementById('realtorLastName').value,
        email: document.getElementById('realtorEmail').value,
        phone: document.getElementById('realtorPhone').value,
        licenseNumber: document.getElementById('realtorLicenseNumber').value,
        yearsOfExperience: parseInt(document.getElementById('realtorYearsOfExperience').value) || null,
        specialization: document.getElementById('realtorSpecialization').value,
        bio: document.getElementById('realtorBio').value,
        agency: { id: parseInt(document.getElementById('realtorAgency').value) },
        active: document.getElementById('realtorActive').checked
    };

    try {
        const url = id ? `${API_URL}/realtors/${id}` : `${API_URL}/realtors`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(realtorData)
        });

        if (response.ok) {
            closeModal('realtorModal');
            loadRealtors();
            loadRealtorsForSelect(); // Refresh select options
        } else {
            const error = await response.json();
            alert('Error: ' + error.message);
        }
    } catch (error) {
        alert('Error saving realtor: ' + error.message);
    }
}

async function deleteRealtor(id) {
    if (!confirm('Are you sure you want to delete this realtor?')) return;

    try {
        const response = await fetch(`${API_URL}/realtors/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadRealtors();
            loadRealtorsForSelect();
        } else {
            alert('Error deleting realtor');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function toggleRealtorStatus(id, activate) {
    const endpoint = activate ? 'activate' : 'deactivate';
    
    try {
        const response = await fetch(`${API_URL}/realtors/${id}/${endpoint}`, {
            method: 'PATCH'
        });

        if (response.ok) {
            loadRealtors();
        } else {
            alert('Error updating realtor status');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

// ========== AGENCIES ==========

async function loadAgencies() {
    const container = document.getElementById('agencies-list');
    container.innerHTML = '<div class="loading">Loading agencies...</div>';

    try {
        const response = await fetch(`${API_URL}/agencies`);
        const agencies = await response.json();

        if (agencies.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No agencies found</h3><p>Add your first agency to get started</p></div>';
            return;
        }

        container.innerHTML = agencies.map(agency => `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${agency.name}</h3>
                    <span class="card-badge badge-${agency.active ? 'active' : 'inactive'}">
                        ${agency.active ? 'Active' : 'Inactive'}
                    </span>
                </div>

                <div class="contact-info">
                    <p>📧 ${agency.email}</p>
                    <p>📱 ${agency.phone}</p>
                    <p>📍 ${agency.address}, ${agency.city}, ${agency.state} ${agency.zipCode}</p>
                    ${agency.website ? `<p>🌐 <a href="${agency.website}" target="_blank">${agency.website}</a></p>` : ''}
                    <p>🏢 License: ${agency.licenseNumber}</p>
                    ${agency.foundedYear ? `<p>📅 Founded: ${agency.foundedYear}</p>` : ''}
                </div>

                ${agency.description ? `<div class="card-description">${agency.description.substring(0, 120)}${agency.description.length > 120 ? '...' : ''}</div>` : ''}

                <div class="card-footer">
                    <button class="btn btn-sm btn-primary" onclick="editAgency(${agency.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteAgency(${agency.id})">Delete</button>
                    ${agency.active ? 
                        `<button class="btn btn-sm btn-secondary" onclick="toggleAgencyStatus(${agency.id}, false)">Deactivate</button>` :
                        `<button class="btn btn-sm btn-success" onclick="toggleAgencyStatus(${agency.id}, true)">Activate</button>`
                    }
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<div class="empty-state"><h3>Error loading agencies</h3><p>' + error.message + '</p></div>';
    }
}

async function filterAgencies() {
    const city = document.getElementById('filterAgencyCity').value;
    const state = document.getElementById('filterAgencyState').value;

    let url = `${API_URL}/agencies`;
    
    if (city) {
        url = `${API_URL}/agencies/city/${encodeURIComponent(city)}`;
    } else if (state) {
        url = `${API_URL}/agencies/state/${encodeURIComponent(state)}`;
    }

    const container = document.getElementById('agencies-list');
    container.innerHTML = '<div class="loading">Filtering...</div>';

    try {
        const response = await fetch(url);
        const agencies = await response.json();

        if (agencies.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No agencies found</h3></div>';
            return;
        }

        container.innerHTML = agencies.map(agency => `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${agency.name}</h3>
                    <span class="card-badge badge-${agency.active ? 'active' : 'inactive'}">
                        ${agency.active ? 'Active' : 'Inactive'}
                    </span>
                </div>

                <div class="contact-info">
                    <p>📧 ${agency.email}</p>
                    <p>📱 ${agency.phone}</p>
                    <p>📍 ${agency.address}, ${agency.city}, ${agency.state}</p>
                </div>

                <div class="card-footer">
                    <button class="btn btn-sm btn-primary" onclick="editAgency(${agency.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteAgency(${agency.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<div class="empty-state"><h3>Error filtering agencies</h3><p>' + error.message + '</p></div>';
    }
}

function showAddAgencyModal() {
    document.getElementById('agencyModalTitle').textContent = 'Add Agency';
    document.getElementById('agencyForm').reset();
    document.getElementById('agencyId').value = '';
    document.getElementById('agencyActive').checked = true;
    document.getElementById('agencyModal').classList.add('active');
}

async function editAgency(id) {
    try {
        const response = await fetch(`${API_URL}/agencies/${id}`);
        const agency = await response.json();

        document.getElementById('agencyModalTitle').textContent = 'Edit Agency';
        document.getElementById('agencyId').value = agency.id;
        document.getElementById('agencyName').value = agency.name;
        document.getElementById('agencyEmail').value = agency.email;
        document.getElementById('agencyPhone').value = agency.phone;
        document.getElementById('agencyAddress').value = agency.address;
        document.getElementById('agencyCity').value = agency.city;
        document.getElementById('agencyState').value = agency.state;
        document.getElementById('agencyZipCode').value = agency.zipCode;
        document.getElementById('agencyLicenseNumber').value = agency.licenseNumber;
        document.getElementById('agencyFoundedYear').value = agency.foundedYear || '';
        document.getElementById('agencyWebsite').value = agency.website || '';
        document.getElementById('agencyDescription').value = agency.description || '';
        document.getElementById('agencyActive').checked = agency.active;

        document.getElementById('agencyModal').classList.add('active');
    } catch (error) {
        alert('Error loading agency: ' + error.message);
    }
}

async function saveAgency(event) {
    event.preventDefault();

    const id = document.getElementById('agencyId').value;
    const agencyData = {
        name: document.getElementById('agencyName').value,
        email: document.getElementById('agencyEmail').value,
        phone: document.getElementById('agencyPhone').value,
        address: document.getElementById('agencyAddress').value,
        city: document.getElementById('agencyCity').value,
        state: document.getElementById('agencyState').value,
        zipCode: document.getElementById('agencyZipCode').value,
        licenseNumber: document.getElementById('agencyLicenseNumber').value,
        foundedYear: parseInt(document.getElementById('agencyFoundedYear').value) || null,
        website: document.getElementById('agencyWebsite').value,
        description: document.getElementById('agencyDescription').value,
        active: document.getElementById('agencyActive').checked
    };

    try {
        const url = id ? `${API_URL}/agencies/${id}` : `${API_URL}/agencies`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(agencyData)
        });

        if (response.ok) {
            closeModal('agencyModal');
            loadAgencies();
            loadAgenciesForSelect(); // Refresh select options
        } else {
            const error = await response.json();
            alert('Error: ' + error.message);
        }
    } catch (error) {
        alert('Error saving agency: ' + error.message);
    }
}

async function deleteAgency(id) {
    if (!confirm('Are you sure you want to delete this agency? This will also delete all associated realtors and properties.')) return;

    try {
        const response = await fetch(`${API_URL}/agencies/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadAgencies();
            loadAgenciesForSelect();
        } else {
            alert('Error deleting agency');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function toggleAgencyStatus(id, activate) {
    const endpoint = activate ? 'activate' : 'deactivate';
    
    try {
        const response = await fetch(`${API_URL}/agencies/${id}/${endpoint}`, {
            method: 'PATCH'
        });

        if (response.ok) {
            loadAgencies();
        } else {
            alert('Error updating agency status');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

// ========== HELPER FUNCTIONS ==========

async function loadAgenciesForSelect() {
    try {
        const response = await fetch(`${API_URL}/agencies`);
        const agencies = await response.json();

        const options = agencies.map(agency => 
            `<option value="${agency.id}">${agency.name}</option>`
        ).join('');

        document.getElementById('propertyAgency').innerHTML = '<option value="">Select Agency</option>' + options;
        document.getElementById('realtorAgency').innerHTML = '<option value="">Select Agency</option>' + options;
        document.getElementById('filterRealtorAgency').innerHTML = '<option value="">All Agencies</option>' + options;
    } catch (error) {
        console.error('Error loading agencies:', error);
    }
}

async function loadRealtorsForSelect() {
    try {
        const response = await fetch(`${API_URL}/realtors/active`);
        const realtors = await response.json();

        const options = realtors.map(realtor => 
            `<option value="${realtor.id}">${realtor.firstName} ${realtor.lastName}</option>`
        ).join('');

        document.getElementById('propertyRealtor').innerHTML = '<option value="">Select Realtor</option>' + options;
    } catch (error) {
        console.error('Error loading realtors:', error);
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}
