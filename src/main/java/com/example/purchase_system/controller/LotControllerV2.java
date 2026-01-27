package com.example.purchase_system.controller;

import org.jooq.DSLContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v2/lots")
public class LotControllerV2 {

    @Autowired
    private DSLContext dsl;

    @GetMapping
    public ResponseEntity<?> getAllLots() {
        try {
            List<Map<String, Object>> lots = dsl.fetch("SELECT * FROM purchase.lot").intoMaps();
            return ResponseEntity.ok(Map.of(
                "success", true,
                "data", lots,
                "count", lots.size()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "success", false,
                    "error", e.getMessage()
                ));
        }
    }

    @PostMapping
    public ResponseEntity<?> createLot(@RequestBody Map<String, Object> lot) {
        try {
            // Validation simple
            if (lot.get("lotName") == null || lot.get("customerCode") == null) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "error", "lotName and customerCode are required"
                ));
            }
            
            // Vérifier si le client existe
            boolean customerExists = dsl.fetchExists(
                dsl.selectOne().from("purchase.customer")
                   .where("customer_code = ?", lot.get("customerCode"))
            );
            
            if (!customerExists) {
                return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "error", "Customer does not exist"
                ));
            }
            
            dsl.execute(
                "INSERT INTO purchase.lot (lot_name, customer_code, price, currency_code, nds_rate, place_delivery, date_delivery) VALUES (?, ?, ?, ?, ?, ?, ?)",
                lot.get("lotName"),
                lot.get("customerCode"),
                lot.get("price"),
                lot.get("currencyCode"),
                lot.get("ndsRate"),
                lot.get("placeDelivery"),
                lot.get("dateDelivery")
            );
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Lot created successfully"
            ));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "success", false,
                    "error", e.getMessage()
                ));
        }
    }

    @DeleteMapping("/{lotName}/{customerCode}")
    public ResponseEntity<?> deleteLot(
            @PathVariable String lotName,
            @PathVariable String customerCode) {
        try {
            int deleted = dsl.execute(
                "DELETE FROM purchase.lot WHERE lot_name = ? AND customer_code = ?",
                lotName, customerCode
            );
            
            if (deleted > 0) {
                return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "Lot deleted successfully"
                ));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of(
                        "success", false,
                        "error", "Lot not found"
                    ));
            }
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "success", false,
                    "error", e.getMessage()
                ));
        }
    }
}
