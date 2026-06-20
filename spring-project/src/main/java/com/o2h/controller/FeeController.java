package com.o2h.controller;

import com.o2h.entity.StudentFee;
import com.o2h.repository.StudentFeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/fees")
@CrossOrigin(origins = "*", maxAge = 3600)
public class FeeController {

    @Autowired
    private StudentFeeRepository studentFeeRepository;

    @GetMapping
    public ResponseEntity<List<StudentFee>> getAllFees() {
        List<StudentFee> fees = studentFeeRepository.findAll();
        return ResponseEntity.ok(fees);
    }

    @GetMapping("/{id}")
    public ResponseEntity<StudentFee> getFeeById(@PathVariable Long id) {
        Optional<StudentFee> fee = studentFeeRepository.findById(id);
        return fee.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<StudentFee>> getFeesByStudent(@PathVariable Long studentId) {
        List<StudentFee> fees = studentFeeRepository.findByStudentId(studentId);
        return ResponseEntity.ok(fees);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<StudentFee>> getFeesByStatus(@PathVariable String status) {
        List<StudentFee> fees = studentFeeRepository.findByStatus(status);
        return ResponseEntity.ok(fees);
    }

    @PostMapping
    public ResponseEntity<StudentFee> createFee(@RequestBody StudentFee fee) {
        StudentFee savedFee = studentFeeRepository.save(fee);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedFee);
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudentFee> updateFee(@PathVariable Long id, @RequestBody StudentFee feeDetails) {
        Optional<StudentFee> optional = studentFeeRepository.findById(id);
        if (optional.isPresent()) {
            StudentFee fee = optional.get();
            if (feeDetails.getPaidAmount() != null) fee.setPaidAmount(feeDetails.getPaidAmount());
            if (feeDetails.getBalance() != null) fee.setBalance(feeDetails.getBalance());
            if (feeDetails.getStatus() != null) fee.setStatus(feeDetails.getStatus());
            StudentFee updated = studentFeeRepository.save(fee);
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFee(@PathVariable Long id) {
        if (studentFeeRepository.existsById(id)) {
            studentFeeRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
