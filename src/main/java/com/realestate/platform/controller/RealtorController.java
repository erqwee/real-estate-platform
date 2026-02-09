package com.realestate.platform.controller;

import com.realestate.platform.domain.Realtor;
import com.realestate.platform.service.RealtorService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/realtors")
@CrossOrigin(origins = "*")
public class RealtorController {

    private final RealtorService realtorService;

    public RealtorController(RealtorService realtorService) {
        this.realtorService = realtorService;
    }

    @GetMapping
    public ResponseEntity<List<Realtor>> getAllRealtors() {
        return ResponseEntity.ok(realtorService.getAllRealtors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Realtor> getRealtorById(@PathVariable Long id) {
        return ResponseEntity.ok(realtorService.getRealtorById(id));
    }

    @PostMapping
    public ResponseEntity<Realtor> createRealtor(@RequestBody Realtor realtor) {
        Realtor createdRealtor = realtorService.createRealtor(realtor);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdRealtor);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Realtor> updateRealtor(
            @PathVariable Long id,
            @RequestBody Realtor realtor) {
        Realtor updatedRealtor = realtorService.updateRealtor(id, realtor);
        return ResponseEntity.ok(updatedRealtor);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRealtor(@PathVariable Long id) {
        realtorService.deleteRealtor(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<Realtor> getRealtorByEmail(@PathVariable String email) {
        return ResponseEntity.ok(realtorService.getRealtorByEmail(email));
    }

    @GetMapping("/agency/{agencyId}")
    public ResponseEntity<List<Realtor>> getRealtorsByAgency(@PathVariable Long agencyId) {
        return ResponseEntity.ok(realtorService.getRealtorsByAgency(agencyId));
    }

    @GetMapping("/active")
    public ResponseEntity<List<Realtor>> getActiveRealtors() {
        return ResponseEntity.ok(realtorService.getActiveRealtors());
    }

    @GetMapping("/specialization/{specialization}")
    public ResponseEntity<List<Realtor>> getRealtorsBySpecialization(@PathVariable String specialization) {
        return ResponseEntity.ok(realtorService.getRealtorsBySpecialization(specialization));
    }

    @PatchMapping("/{id}/deactivate")
    public ResponseEntity<Realtor> deactivateRealtor(@PathVariable Long id) {
        return ResponseEntity.ok(realtorService.deactivateRealtor(id));
    }

    @PatchMapping("/{id}/activate")
    public ResponseEntity<Realtor> activateRealtor(@PathVariable Long id) {
        return ResponseEntity.ok(realtorService.activateRealtor(id));
    }

    @GetMapping("/{id}/property-count")
    public ResponseEntity<Long> getPropertyCount(@PathVariable Long id) {
        return ResponseEntity.ok(realtorService.getPropertyCountByRealtor(id));
    }
}
