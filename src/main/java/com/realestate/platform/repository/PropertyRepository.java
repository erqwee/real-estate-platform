package com.realestate.platform.repository;

import com.realestate.platform.domain.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {

    List<Property> findByCity(String city);

    List<Property> findByState(String state);

    List<Property> findByStatus(Property.PropertyStatus status);

    List<Property> findByPropertyType(Property.PropertyType propertyType);

    List<Property> findByRealtorId(Long realtorId);

    List<Property> findByAgencyId(Long agencyId);

    @Query("SELECT p FROM Property p WHERE p.price BETWEEN :minPrice AND :maxPrice")
    List<Property> findByPriceRange(@Param("minPrice") BigDecimal minPrice, 
                                     @Param("maxPrice") BigDecimal maxPrice);

    @Query("SELECT p FROM Property p WHERE p.bedrooms >= :minBedrooms")
    List<Property> findByMinBedrooms(@Param("minBedrooms") Integer minBedrooms);

    @Query("SELECT p FROM Property p WHERE p.city = :city AND p.status = :status")
    List<Property> findByCityAndStatus(@Param("city") String city, 
                                        @Param("status") Property.PropertyStatus status);

    @Query("SELECT p FROM Property p WHERE " +
           "(:city IS NULL OR p.city = :city) AND " +
           "(:propertyType IS NULL OR p.propertyType = :propertyType) AND " +
           "(:minPrice IS NULL OR p.price >= :minPrice) AND " +
           "(:maxPrice IS NULL OR p.price <= :maxPrice) AND " +
           "(:minBedrooms IS NULL OR p.bedrooms >= :minBedrooms)")
    List<Property> searchProperties(@Param("city") String city,
                                     @Param("propertyType") Property.PropertyType propertyType,
                                     @Param("minPrice") BigDecimal minPrice,
                                     @Param("maxPrice") BigDecimal maxPrice,
                                     @Param("minBedrooms") Integer minBedrooms);
}
