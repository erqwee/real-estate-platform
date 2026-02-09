package com.realestate.platform.service;

import com.realestate.platform.domain.RealEstateAgency;
import com.realestate.platform.domain.Realtor;
import com.realestate.platform.exception.DuplicateResourceException;
import com.realestate.platform.exception.ResourceNotFoundException;
import com.realestate.platform.repository.RealEstateAgencyRepository;
import com.realestate.platform.repository.RealtorRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class RealtorService {

    private final RealtorRepository realtorRepository;
    private final RealEstateAgencyRepository agencyRepository;

    public RealtorService(RealtorRepository realtorRepository,
                         RealEstateAgencyRepository agencyRepository) {
        this.realtorRepository = realtorRepository;
        this.agencyRepository = agencyRepository;
    }

    public List<Realtor> getAllRealtors() {
        return realtorRepository.findAll();
    }

    public Realtor getRealtorById(Long id) {
        return realtorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Realtor not found with id: " + id));
    }

    public Realtor createRealtor(Realtor realtor) {
        // Check if email already exists
        if (realtorRepository.existsByEmail(realtor.getEmail())) {
            throw new DuplicateResourceException("Realtor with email " + realtor.getEmail() + " already exists");
        }

        // Check if license number already exists
        if (realtorRepository.existsByLicenseNumber(realtor.getLicenseNumber())) {
            throw new DuplicateResourceException("Realtor with license number " + realtor.getLicenseNumber() + " already exists");
        }

        // Validate agency exists
        RealEstateAgency agency = agencyRepository.findById(realtor.getAgency().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Agency not found with id: " + realtor.getAgency().getId()));

        realtor.setAgency(agency);
        return realtorRepository.save(realtor);
    }

    public Realtor updateRealtor(Long id, Realtor realtorDetails) {
        Realtor realtor = getRealtorById(id);

        // Check email uniqueness if changed
        if (!realtor.getEmail().equals(realtorDetails.getEmail()) && 
            realtorRepository.existsByEmail(realtorDetails.getEmail())) {
            throw new DuplicateResourceException("Realtor with email " + realtorDetails.getEmail() + " already exists");
        }

        // Check license number uniqueness if changed
        if (!realtor.getLicenseNumber().equals(realtorDetails.getLicenseNumber()) && 
            realtorRepository.existsByLicenseNumber(realtorDetails.getLicenseNumber())) {
            throw new DuplicateResourceException("Realtor with license number " + realtorDetails.getLicenseNumber() + " already exists");
        }

        realtor.setFirstName(realtorDetails.getFirstName());
        realtor.setLastName(realtorDetails.getLastName());
        realtor.setEmail(realtorDetails.getEmail());
        realtor.setPhone(realtorDetails.getPhone());
        realtor.setLicenseNumber(realtorDetails.getLicenseNumber());
        realtor.setBio(realtorDetails.getBio());
        realtor.setYearsOfExperience(realtorDetails.getYearsOfExperience());
        realtor.setSpecialization(realtorDetails.getSpecialization());
        realtor.setActive(realtorDetails.getActive());

        if (realtorDetails.getAgency() != null && realtorDetails.getAgency().getId() != null) {
            RealEstateAgency agency = agencyRepository.findById(realtorDetails.getAgency().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Agency not found with id: " + realtorDetails.getAgency().getId()));
            realtor.setAgency(agency);
        }

        return realtorRepository.save(realtor);
    }

    public void deleteRealtor(Long id) {
        Realtor realtor = getRealtorById(id);
        realtorRepository.delete(realtor);
    }

    public Realtor getRealtorByEmail(String email) {
        return realtorRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Realtor not found with email: " + email));
    }

    public List<Realtor> getRealtorsByAgency(Long agencyId) {
        return realtorRepository.findByAgencyId(agencyId);
    }

    public List<Realtor> getActiveRealtors() {
        return realtorRepository.findByActive(true);
    }

    public List<Realtor> getRealtorsBySpecialization(String specialization) {
        return realtorRepository.findBySpecialization(specialization);
    }

    public Realtor deactivateRealtor(Long id) {
        Realtor realtor = getRealtorById(id);
        realtor.setActive(false);
        return realtorRepository.save(realtor);
    }

    public Realtor activateRealtor(Long id) {
        Realtor realtor = getRealtorById(id);
        realtor.setActive(true);
        return realtorRepository.save(realtor);
    }

    public Long getPropertyCountByRealtor(Long realtorId) {
        getRealtorById(realtorId); // Validate realtor exists
        return realtorRepository.countPropertiesByRealtorId(realtorId);
    }
}
