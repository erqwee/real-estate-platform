package com.realestate.platform.service;

import com.realestate.platform.domain.Property;
import com.realestate.platform.domain.RealEstateAgency;
import com.realestate.platform.domain.Realtor;
import com.realestate.platform.exception.ResourceNotFoundException;
import com.realestate.platform.repository.PropertyRepository;
import com.realestate.platform.repository.RealEstateAgencyRepository;
import com.realestate.platform.repository.RealtorRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class PropertyService {

    private final PropertyRepository propertyRepository;
    private final RealtorRepository realtorRepository;
    private final RealEstateAgencyRepository agencyRepository;

    public PropertyService(PropertyRepository propertyRepository, 
                          RealtorRepository realtorRepository,
                          RealEstateAgencyRepository agencyRepository) {
        this.propertyRepository = propertyRepository;
        this.realtorRepository = realtorRepository;
        this.agencyRepository = agencyRepository;
    }

    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));
    }

    public Property createProperty(Property property) {
        // Validate realtor exists
        Realtor realtor = realtorRepository.findById(property.getRealtor().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Realtor not found with id: " + property.getRealtor().getId()));

        // Validate agency exists
        RealEstateAgency agency = agencyRepository.findById(property.getAgency().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Agency not found with id: " + property.getAgency().getId()));

        property.setRealtor(realtor);
        property.setAgency(agency);
        
        return propertyRepository.save(property);
    }

    public Property updateProperty(Long id, Property propertyDetails) {
        Property property = getPropertyById(id);

        property.setTitle(propertyDetails.getTitle());
        property.setDescription(propertyDetails.getDescription());
        property.setAddress(propertyDetails.getAddress());
        property.setCity(propertyDetails.getCity());
        property.setState(propertyDetails.getState());
        property.setZipCode(propertyDetails.getZipCode());
        property.setPrice(propertyDetails.getPrice());
        property.setBedrooms(propertyDetails.getBedrooms());
        property.setBathrooms(propertyDetails.getBathrooms());
        property.setSquareFeet(propertyDetails.getSquareFeet());
        property.setPropertyType(propertyDetails.getPropertyType());
        property.setStatus(propertyDetails.getStatus());
        property.setYearBuilt(propertyDetails.getYearBuilt());
        property.setParkingSpaces(propertyDetails.getParkingSpaces());
        property.setHasGarden(propertyDetails.getHasGarden());
        property.setHasPool(propertyDetails.getHasPool());

        if (propertyDetails.getRealtor() != null && propertyDetails.getRealtor().getId() != null) {
            Realtor realtor = realtorRepository.findById(propertyDetails.getRealtor().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Realtor not found with id: " + propertyDetails.getRealtor().getId()));
            property.setRealtor(realtor);
        }

        return propertyRepository.save(property);
    }

    public void deleteProperty(Long id) {
        Property property = getPropertyById(id);
        propertyRepository.delete(property);
    }

    public List<Property> getPropertiesByCity(String city) {
        return propertyRepository.findByCity(city);
    }

    public List<Property> getPropertiesByState(String state) {
        return propertyRepository.findByState(state);
    }

    public List<Property> getPropertiesByStatus(Property.PropertyStatus status) {
        return propertyRepository.findByStatus(status);
    }

    public List<Property> getPropertiesByType(Property.PropertyType propertyType) {
        return propertyRepository.findByPropertyType(propertyType);
    }

    public List<Property> getPropertiesByRealtor(Long realtorId) {
        return propertyRepository.findByRealtorId(realtorId);
    }

    public List<Property> getPropertiesByAgency(Long agencyId) {
        return propertyRepository.findByAgencyId(agencyId);
    }

    public List<Property> getPropertiesByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        return propertyRepository.findByPriceRange(minPrice, maxPrice);
    }

    public List<Property> searchProperties(String city, Property.PropertyType propertyType,
                                            BigDecimal minPrice, BigDecimal maxPrice,
                                            Integer minBedrooms) {
        return propertyRepository.searchProperties(city, propertyType, minPrice, maxPrice, minBedrooms);
    }

    public Property updatePropertyStatus(Long id, Property.PropertyStatus status) {
        Property property = getPropertyById(id);
        property.setStatus(status);
        return propertyRepository.save(property);
    }
}
