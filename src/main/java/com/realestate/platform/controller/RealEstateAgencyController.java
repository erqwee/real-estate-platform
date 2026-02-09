package com.realestate.platform.controller;

import com.realestate.platform.domain.RealEstateAgency;
import com.realestate.platform.service.RealEstateAgencyService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agencies")
@CrossOrigin(origins = "*")
public class RealEstateAgencyController {

    private final RealEstateAgencyService agencyService;

    public RealEstateAgencyController(RealEstateAgencyService agencyService) {
        this.agencyService = agencyService;
    }

    @GetMapping
    public ResponseEntity<List<RealEstateAgency>> getAllAgencies() {
        return ResponseEntity.ok(agencyService.getAllAgencies());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RealEstateAgency> getAgencyById(@PathVariable Long id) {
        return ResponseEntity.ok(agencyService.getAgencyById(id));
    }

    @PostMapping
    public ResponseEntity<RealEstateAgency> createAgency(@RequestBody RealEstateAgency agency) {
        RealEstateAgency createdAgency = agencyService.createAgency(agency);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdAgency);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RealEstateAgency> updateAgency(
            @PathVariable Long id,
            @RequestBody RealEstateAgency agency) {
        RealEstateAgency updatedAgency = agencyService.updateAgency(id, agency);
        return ResponseEntity.ok(updatedAgency);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAgency(@PathVariable Long id) {
        agencyService.deleteAgency(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/name/{name}")
    public ResponseEntity<RealEstateAgency> getAgencyByName(@PathVariable String name) {
        return ResponseEntity.ok(agencyService.getAgencyByName(name));
    }

    @GetMapping("/city/{city}")
    public ResponseEntity<List<RealEstateAgency>> getAgenciesByCity(@PathVariable String city) {
        return ResponseEntity.ok(agencyService.getAgenciesByCity(city));
    }

    @GetMapping("/state/{state}")
    public ResponseEntity<List<RealEstateAgency>> getAgenciesByState(@PathVariable String state) {
        return ResponseEntity.ok(agencyService.getAgenciesByState(state));
    }

    @GetMapping("/active")
    public ResponseEntity<List<RealEstateAgency>> getActiveAgencies() {
        return ResponseEntity.ok(agencyService.getActiveAgencies());
    }

    @PatchMapping("/{id}/deactivate")
    public ResponseEntity<RealEstateAgency> deactivateAgency(@PathVariable Long id) {
        return ResponseEntity.ok(agencyService.deactivateAgency(id));
    }

    @PatchMapping("/{id}/activate")
    public ResponseEntity<RealEstateAgency> activateAgency(@PathVariable Long id) {
        return ResponseEntity.ok(agencyService.activateAgency(id));
    }

    @GetMapping("/{id}/active-realtor-count")
    public ResponseEntity<Long> getActiveRealtorCount(@PathVariable Long id) {
        return ResponseEntity.ok(agencyService.getActiveRealtorCount(id));
    }

    @GetMapping("/{id}/property-count")
    public ResponseEntity<Long> getPropertyCount(@PathVariable Long id) {
        return ResponseEntity.ok(agencyService.getPropertyCount(id));

    }
}
