package com.realestate.platform.repository;

import com.realestate.platform.domain.RealEstateAgency;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RealEstateAgencyRepository extends JpaRepository<RealEstateAgency, Long> {

    Optional<RealEstateAgency> findByName(String name);

    Optional<RealEstateAgency> findByEmail(String email);

    Optional<RealEstateAgency> findByLicenseNumber(String licenseNumber);

    List<RealEstateAgency> findByCity(String city);

    List<RealEstateAgency> findByState(String state);

    List<RealEstateAgency> findByActive(Boolean active);

    boolean existsByName(String name);

    boolean existsByEmail(String email);

    boolean existsByLicenseNumber(String licenseNumber);

    @Query("SELECT a FROM RealEstateAgency a WHERE a.foundedYear <= :year")
    List<RealEstateAgency> findByFoundedBeforeOrIn(Integer year);

    @Query("SELECT COUNT(r) FROM Realtor r WHERE r.agency.id = :agencyId AND r.active = true")
    Long countActiveRealtorsByAgencyId(Long agencyId);

    @Query("SELECT COUNT(p) FROM Property p WHERE p.agency.id = :agencyId")
    Long countPropertiesByAgencyId(Long agencyId);
}
