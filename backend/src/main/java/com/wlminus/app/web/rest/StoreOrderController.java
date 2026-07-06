package com.wlminus.app.web.rest;

import com.wlminus.app.domain.OrderStatusEnum;
import com.wlminus.app.domain.StoreOrder;
import com.wlminus.app.repository.StoreOrderRepository;
import com.wlminus.app.service.OrderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.ResponseUtil;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/store")
@Transactional
@Slf4j
@RequiredArgsConstructor
public class StoreOrderController {

    private static final String ENTITY_NAME = "storeOrder";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final StoreOrderRepository storeOrderRepository;
    private final OrderService orderService;

    @PutMapping("/{id}")
    public ResponseEntity<StoreOrder> acceptOrder(@PathVariable("id") UUID id) {
        log.debug("REST request to patch order status : {}", id);
        StoreOrder rel = orderService.changeOrderStatus(id, OrderStatusEnum.ORDER_IN_PROGRESS);
        return ResponseEntity.ok(rel);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<StoreOrder> deleteStoreOrder(@PathVariable("id") UUID id) {
        StoreOrder rel = orderService.changeOrderStatus(id, OrderStatusEnum.ORDER_DECLINE);
        return ResponseEntity.ok(rel);
    }

    @GetMapping("")
    public List<StoreOrder> getAllStoreOrders() {
        log.debug("REST request to get all StoreOrders");
        return orderService.getStoreOrder();
    }

    @GetMapping("/{id}")
    public ResponseEntity<StoreOrder> getStoreOrder(@PathVariable("id") UUID id) {
        log.debug("REST request to get StoreOrder : {}", id);
        Optional<StoreOrder> storeOrder = storeOrderRepository.findOneById(id);
        return ResponseUtil.wrapOrNotFound(storeOrder);
    }
}
