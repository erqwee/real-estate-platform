package com.realestate.platform.service;

import com.realestate.platform.domain.RealEstateAgency;
import com.realestate.platform.exception.DuplicateResourceException;
import com.realestate.platform.exception.ResourceNotFoundException;
import com.realestate.platform.repository.RealEstateAgencyRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class RealEstateAgencyService {

    private final RealEstateAgencyRepository agencyRepository;

    public RealEstateAgencyService(RealEstateAgencyRepository agencyRepository) {
        this.agencyRepository = agencyRepository;
    }

    public List<RealEstateAgency> getAllAgencies() {
        return agencyRepository.findAll();
    }

    public RealEstateAgency getAgencyById(Long id) {
        return agencyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Agency not found with id: " + id));
    }

    public RealEstateAgency createAgency(RealEstateAgency agency) {
        // Check if name already exists
        if (agencyRepository.existsByName(agency.getName())) {
            throw new DuplicateResourceException("Agency with name " + agency.getName() + " already exists");
        }

        // Check if email already exists
        if (agencyRepository.existsByEmail(agency.getEmail())) {
            throw new DuplicateResourceException("Agency with email " + agency.getEmail() + " already exists");
        }

        // Check if license number already exists
        if (agencyRepository.existsByLicenseNumber(agency.getLicenseNumber())) {
            throw new DuplicateResourceException("Agency with license number " + agency.getLicenseNumber() + " already exists");
        }

        return agencyRepository.save(agency);
    }

    public RealEstateAgency updateAgency(Long id, RealEstateAgency agencyDetails) {
        RealEstateAgency agency = getAgencyById(id);

        // Check name uniqueness if changed
        if (!agency.getName().equals(agencyDetails.getName()) && 
            agencyRepository.existsByName(agencyDetails.getName())) {
            throw new DuplicateResourceException("Agency with name " + agencyDetails.getName() + " already exists");
        }

        // Check email uniqueness if changed
        if (!agency.getEmail().equals(agencyDetails.getEmail()) && 
            agencyRepository.existsByEmail(agencyDetails.getEmail())) {
            throw new DuplicateResourceException("Agency with email " + agencyDetails.getEmail() + " already exists");
        }

        // Check license number uniqueness if changed
        if (!agency.getLicenseNumber().equals(agencyDetails.getLicenseNumber()) && 
            agencyRepository.existsByLicenseNumber(agencyDetails.getLicenseNumber())) {
            throw new DuplicateResourceException("Agency with license number " + agencyDetails.getLicenseNumber() + " already exists");
        }

        agency.setName(agencyDetails.getName());
        agency.setAddress(agencyDetails.getAddress());
        agency.setCity(agencyDetails.getCity());
        agency.setState(agencyDetails.getState());
        agency.setZipCode(agencyDetails.getZipCode());
        agency.setPhone(agencyDetails.getPhone());
        agency.setEmail(agencyDetails.getEmail());
        agency.setWebsite(agencyDetails.getWebsite());
        agency.setDescription(agencyDetails.getDescription());
        agency.setLicenseNumber(agencyDetails.getLicenseNumber());
        agency.setFoundedYear(agencyDetails.getFoundedYear());
        agency.setActive(agencyDetails.getActive());

        return agencyRepository.save(agency);
    }

    public void deleteAgency(Long id) {
        RealEstateAgency agency = getAgencyById(id);
        agencyRepository.delete(agency);
    }

    public RealEstateAgency getAgencyByName(String name) {
        return agencyRepository.findByName(name)
                .orElseThrow(() -> new ResourceNotFoundException("Agency not found with name: " + name));
    }

    public List<RealEstateAgency> getAgenciesByCity(String city) {
        return agencyRepository.findByCity(city);
    }

    public List<RealEstateAgency> getAgenciesByState(String state) {
        return agencyRepository.findByState(state);
    }

    public List<RealEstateAgency> getActiveAgencies() {
        return agencyRepository.findByActive(true);
    }

    public RealEstateAgency deactivateAgency(Long id) {
        RealEstateAgency agency = getAgencyById(id);
        agency.setActive(false);
        return agencyRepository.save(agency);
    }

    public RealEstateAgency activateAgency(Long id) {
        RealEstateAgency agency = getAgencyById(id);
        agency.setActive(true);
        return agencyRepository.save(agency);
    }

    public Long getActiveRealtorCount(Long agencyId) {
        getAgencyById(agencyId); // Validate agency exists
        return agencyRepository.countActiveRealtorsByAgencyId(agencyId);
    }

    public Long getPropertyCount(Long agencyId) {
        getAgencyById(agencyId); // Validate agency exists
        return agencyRepository.countPropertiesByAgencyId(agencyId);
    }
}
