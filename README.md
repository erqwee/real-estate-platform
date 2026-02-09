# Real Estate Listing Platform

A comprehensive Real Estate Listing Platform built with Spring Boot, PostgreSQL, and RESTful API design. This platform enables management of real estate properties, realtors, and agencies.

## 🏗️ Project Structure

```
real-estate-platform/
├── src/
│   └── main/
│       ├── java/com/realestate/platform/
│       │   ├── RealEstatePlatformApplication.java
│       │   ├── controller/
│       │   │   ├── PropertyController.java
│       │   │   ├── RealtorController.java
│       │   │   └── RealEstateAgencyController.java
│       │   ├── domain/
│       │   │   ├── Property.java
│       │   │   ├── Realtor.java
│       │   │   └── RealEstateAgency.java
│       │   ├── repository/
│       │   │   ├── PropertyRepository.java
│       │   │   ├── RealtorRepository.java
│       │   │   └── RealEstateAgencyRepository.java
│       │   ├── service/
│       │   │   ├── PropertyService.java
│       │   │   ├── RealtorService.java
│       │   │   └── RealEstateAgencyService.java
│       │   └── exception/
│       │       ├── ResourceNotFoundException.java
│       │       ├── DuplicateResourceException.java
│       │       └── GlobalExceptionHandler.java
│       └── resources/
│           └── application.properties
├── database.sql
├── Real_Estate_Platform_API.postman_collection.json
├── pom.xml
└── README.md
```

## 🚀 Features

### Frontend Web Application

- ✅ Modern, responsive single-page application
- ✅ Beautiful gradient UI with smooth animations
- ✅ Three main sections: Properties, Realtors, Agencies
- ✅ Complete CRUD operations through intuitive forms
- ✅ Advanced property search and filtering
- ✅ Real-time data updates
- ✅ Modal-based forms for adding/editing
- ✅ Responsive design for mobile and desktop
- ✅ No external dependencies - pure vanilla JavaScript

### Core Entities

1. **Property**
   - Property listings with detailed information
   - Multiple property types (House, Apartment, Condo, Townhouse, Land, Commercial)
   - Property status tracking (Available, Pending, Sold, Rented)
   - Advanced search and filtering capabilities

2. **Realtor**
   - Realtor profiles with license information
   - Specialization tracking
   - Experience management
   - Active/Inactive status

3. **Real Estate Agency**
   - Agency information and credentials
   - License management
   - Realtor and property association

### Key Features

- ✅ Full CRUD operations for all entities
- ✅ Advanced property search with multiple filters
- ✅ Price range queries
- ✅ City and state-based filtering
- ✅ Realtor performance tracking
- ✅ Agency statistics (active realtors, total properties)
- ✅ Global exception handling
- ✅ RESTful API design
- ✅ PostgreSQL database integration
- ✅ JPA/Hibernate ORM

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+
- Postman (for API testing)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd real-estate-platform
```

### 2. Setup PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE real_estate_db;

# Exit psql
\q
```

Or run the provided SQL script:
```bash
psql -U postgres -f database.sql
```

### 3. Configure Database Connection

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/real_estate_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 4. Build the Project

```bash
mvn clean install
```

### 5. Run the Application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### 6. Access the Application

Open your browser and navigate to:
```
http://localhost:8080
```

The web interface will be available with three main sections:
- **Properties** - Browse, search, add, edit, and delete property listings
- **Realtors** - Manage realtor profiles and information
- **Agencies** - Manage real estate agency information

## 🎨 Frontend Features

### User Interface

The web application provides:

1. **Navigation** - Easy switching between Properties, Realtors, and Agencies
2. **Property Search** - Filter by city, type, price range, and bedrooms
3. **CRUD Operations** - Add, edit, view, and delete all entities
4. **Responsive Design** - Works on desktop, tablet, and mobile devices
5. **Real-time Updates** - Immediate reflection of changes
6. **Modal Forms** - Clean, centered forms for data entry
7. **Status Management** - Activate/deactivate realtors and agencies

### Key Pages

- **Properties Page**
  - Grid view of all properties
  - Advanced search filters
  - Property cards with images, price, features
  - Quick edit and delete actions

- **Realtors Page**
  - Realtor profiles with contact information
  - Filter by agency and status
  - Experience and specialization display
  - Activate/deactivate functionality

- **Agencies Page**
  - Agency information cards
  - Filter by city and state
  - Contact details and statistics
  - Status management

## 📊 Database Schema

### Tables

1. **real_estate_agencies**
   - id (Primary Key)
   - name, address, city, state, zip_code
   - phone, email, website
   - description, license_number
   - founded_year, active
   - created_at, updated_at

2. **realtors**
   - id (Primary Key)
   - first_name, last_name
   - email, phone, license_number
   - bio, years_of_experience, specialization
   - agency_id (Foreign Key)
   - active, created_at, updated_at

3. **properties**
   - id (Primary Key)
   - title, description
   - address, city, state, zip_code
   - price, bedrooms, bathrooms, square_feet
   - property_type, status
   - year_built, parking_spaces
   - has_garden, has_pool
   - realtor_id, agency_id (Foreign Keys)
   - created_at, updated_at

## 🔌 API Endpoints

### Agency Endpoints

```
GET    /api/agencies                          - Get all agencies
GET    /api/agencies/{id}                     - Get agency by ID
POST   /api/agencies                          - Create new agency
PUT    /api/agencies/{id}                     - Update agency
DELETE /api/agencies/{id}                     - Delete agency
GET    /api/agencies/name/{name}              - Get agency by name
GET    /api/agencies/city/{city}              - Get agencies by city
GET    /api/agencies/state/{state}            - Get agencies by state
GET    /api/agencies/active                   - Get active agencies
PATCH  /api/agencies/{id}/activate            - Activate agency
PATCH  /api/agencies/{id}/deactivate          - Deactivate agency
GET    /api/agencies/{id}/active-realtor-count - Get active realtor count
GET    /api/agencies/{id}/property-count      - Get property count
```

### Realtor Endpoints

```
GET    /api/realtors                          - Get all realtors
GET    /api/realtors/{id}                     - Get realtor by ID
POST   /api/realtors                          - Create new realtor
PUT    /api/realtors/{id}                     - Update realtor
DELETE /api/realtors/{id}                     - Delete realtor
GET    /api/realtors/email/{email}            - Get realtor by email
GET    /api/realtors/agency/{agencyId}        - Get realtors by agency
GET    /api/realtors/active                   - Get active realtors
GET    /api/realtors/specialization/{spec}   - Get realtors by specialization
PATCH  /api/realtors/{id}/activate            - Activate realtor
PATCH  /api/realtors/{id}/deactivate          - Deactivate realtor
GET    /api/realtors/{id}/property-count      - Get property count
```

### Property Endpoints

```
GET    /api/properties                        - Get all properties
GET    /api/properties/{id}                   - Get property by ID
POST   /api/properties                        - Create new property
PUT    /api/properties/{id}                   - Update property
DELETE /api/properties/{id}                   - Delete property
GET    /api/properties/city/{city}            - Get properties by city
GET    /api/properties/state/{state}          - Get properties by state
GET    /api/properties/status/{status}        - Get properties by status
GET    /api/properties/type/{type}            - Get properties by type
GET    /api/properties/realtor/{realtorId}    - Get properties by realtor
GET    /api/properties/agency/{agencyId}      - Get properties by agency
GET    /api/properties/price-range?minPrice=X&maxPrice=Y - Get properties by price range
GET    /api/properties/search?city=X&propertyType=Y&... - Advanced search
PATCH  /api/properties/{id}/status?status=X   - Update property status
```

## 📝 API Usage Examples

### Create Agency

```bash
POST http://localhost:8080/api/agencies
Content-Type: application/json

{
  "name": "Premium Realty Group",
  "address": "123 Business Ave",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "phone": "212-555-1000",
  "email": "info@premiumrealty.com",
  "website": "www.premiumrealty.com",
  "description": "Leading real estate agency",
  "licenseNumber": "LIC-NY-12345",
  "foundedYear": 2020,
  "active": true
}
```

### Create Realtor

```bash
POST http://localhost:8080/api/realtors
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@premiumrealty.com",
  "phone": "212-555-1001",
  "licenseNumber": "REL-NY-001",
  "bio": "Experienced realtor with 10 years in luxury properties",
  "yearsOfExperience": 10,
  "specialization": "Luxury Residential",
  "agency": {
    "id": 1
  },
  "active": true
}
```

### Create Property

```bash
POST http://localhost:8080/api/properties
Content-Type: application/json

{
  "title": "Luxury Penthouse Manhattan",
  "description": "Stunning penthouse with panoramic views",
  "address": "456 Park Avenue",
  "city": "New York",
  "state": "NY",
  "zipCode": "10022",
  "price": 5500000,
  "bedrooms": 4,
  "bathrooms": 3,
  "squareFeet": 3200,
  "propertyType": "APARTMENT",
  "status": "AVAILABLE",
  "yearBuilt": 2020,
  "parkingSpaces": 2,
  "hasGarden": false,
  "hasPool": false,
  "realtor": {
    "id": 1
  },
  "agency": {
    "id": 1
  }
}
```

### Search Properties

```bash
GET http://localhost:8080/api/properties/search?city=New York&propertyType=APARTMENT&minPrice=1000000&maxPrice=3000000&minBedrooms=2
```

## 🧪 Testing with Postman

1. Import the provided Postman collection:
   - File: `Real_Estate_Platform_API.postman_collection.json`
   
2. The collection includes:
   - All CRUD operations for Agencies
   - All CRUD operations for Realtors
   - All CRUD operations for Properties
   - Advanced search queries
   - Status update operations

## 🔍 Property Types

- `HOUSE` - Single-family house
- `APARTMENT` - Apartment unit
- `CONDO` - Condominium
- `TOWNHOUSE` - Townhouse
- `LAND` - Land plot
- `COMMERCIAL` - Commercial property

## 📊 Property Status

- `AVAILABLE` - Property is available for sale/rent
- `PENDING` - Sale/rental pending
- `SOLD` - Property has been sold
- `RENTED` - Property is rented

## 🛡️ Error Handling

The API uses global exception handling with custom exceptions:

- `ResourceNotFoundException` (404) - Resource not found
- `DuplicateResourceException` (409) - Duplicate resource
- Generic errors (500) - Internal server errors

All errors return JSON with:
- timestamp
- status code
- error message
- request path

## 🔧 Technologies Used

- **Spring Boot 3.2.0** - Application framework
- **Spring Data JPA** - Data persistence
- **PostgreSQL** - Database
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management
- **Hibernate** - ORM framework

## 📈 Future Enhancements

- [ ] User authentication and authorization
- [ ] Image upload for properties
- [ ] Advanced filtering and sorting
- [ ] Property favorites and comparisons
- [ ] Email notifications
- [ ] Property viewing appointments
- [ ] Financial calculations (mortgage, ROI)
- [ ] Integration with mapping services
- [ ] Analytics dashboard

## 👨‍💻 Developer Notes

### Running in Development Mode

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### View SQL Queries

Set in `application.properties`:
```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

### Database Auto-Update

The application is configured with:
```properties
spring.jpa.hibernate.ddl-auto=update
```

For production, change to `validate` or `none`.

## 📞 Support

For issues or questions, please create an issue in the repository.

## 📄 License

This project is licensed under the MIT License.
