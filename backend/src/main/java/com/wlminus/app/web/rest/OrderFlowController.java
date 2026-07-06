package com.wlminus.app.web.rest;

import com.wlminus.app.domain.OrderStatusEnum;
import com.wlminus.app.domain.StoreOrder;
import com.wlminus.app.service.OrderService;
import com.wlminus.app.web.rest.vm.OrderVM;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/order")
public class OrderFlowController {

    private final OrderService orderService;

    @PostMapping
    public ResponseEntity<StoreOrder> order(@RequestBody OrderVM orderVM) {
        log.debug("REST request order Product : {}", orderVM);
        StoreOrder order = orderService.order(orderVM);
        return ResponseEntity.ok(order);
    }

    @PutMapping("/{id}")
    public ResponseEntity<StoreOrder> acceptOrder(@PathVariable("id") UUID id) {
        log.debug("REST request to accept order : {}", id);
        StoreOrder rel = orderService.changeOrderStatus(id, OrderStatusEnum.ORDER_IN_PROGRESS);
        return ResponseEntity.ok(rel);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<StoreOrder> refuseOrder(@PathVariable("id") UUID id) {
        log.debug("REST request to refuse order : {}", id);
        StoreOrder rel = orderService.changeOrderStatus(id, OrderStatusEnum.ORDER_DECLINE);
        return ResponseEntity.ok(rel);
    }

    @GetMapping("/{id}")
    public ResponseEntity<StoreOrder> getOrderStatus(@PathVariable("id") UUID id) {
        log.debug("REST request to get order status : {}", id);
        StoreOrder order = orderService.getOrderStatus(id);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/customer")
    public ResponseEntity<List<StoreOrder>> getListOrderCustomer() {
        List<StoreOrder> order = orderService.getCustomerOrder();
        return ResponseEntity.ok(order);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<StoreOrder> endOrder(@PathVariable("id") UUID id) {
        log.debug("REST request to patch order status : {}", id);
        StoreOrder rel = orderService.changeOrderStatus(id, OrderStatusEnum.ORDER_SUCCESS);
        return ResponseEntity.ok(rel);
    }
}
