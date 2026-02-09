package com.realestate.platform.repository;

import com.realestate.platform.domain.Realtor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RealtorRepository extends JpaRepository<Realtor, Long> {

    Optional<Realtor> findByEmail(String email);

    Optional<Realtor> findByLicenseNumber(String licenseNumber);

    List<Realtor> findByAgencyId(Long agencyId);

    List<Realtor> findByActive(Boolean active);

    List<Realtor> findByAgencyIdAndActive(Long agencyId, Boolean active);

    @Query("SELECT r FROM Realtor r WHERE r.yearsOfExperience >= :minYears")
    List<Realtor> findByMinExperience(Integer minYears);

    @Query("SELECT r FROM Realtor r WHERE LOWER(r.specialization) LIKE LOWER(CONCAT('%', :specialization, '%'))")
    List<Realtor> findBySpecialization(String specialization);

    boolean existsByEmail(String email);

    boolean existsByLicenseNumber(String licenseNumber);

    @Query("SELECT COUNT(p) FROM Property p WHERE p.realtor.id = :realtorId")
    Long countPropertiesByRealtorId(Long realtorId);
}
