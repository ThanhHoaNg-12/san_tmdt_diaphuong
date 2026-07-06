package com.wlminus.app.service;

import com.wlminus.app.domain.*;
import com.wlminus.app.repository.ProductRepository;
import com.wlminus.app.repository.StoreOrderRepository;
import com.wlminus.app.repository.StoreRepository;
import com.wlminus.app.repository.UserRepository;
import com.wlminus.app.security.SecurityUtils;
import com.wlminus.app.web.rest.errors.AppException;
import com.wlminus.app.web.rest.vm.OrderVM;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final StoreRepository storeRepository;
    private final ProductRepository productRepository;
    private final StoreOrderRepository storeOrderRepository;
    private final UserRepository userRepository;

    public StoreOrder order(OrderVM orderVM) {
        Store store = storeRepository.findById(orderVM.getStoreId()).orElseThrow(() -> new AppException("Store not found"));
        User currentUser = SecurityUtils.getCurrentUserLogin()
            .flatMap(userRepository::findOneWithAuthoritiesByLogin)
            .orElseThrow(() -> new AppException("Request not valid"));

        String orderNumber = generateOrderNumber(store.getId());

        List<UUID> productIds = orderVM.getCarts().stream().map(OrderVM.ProductCartVM::getProductId).toList();
        Map<UUID, Product> products = productRepository
            .findProductByIdIn(productIds)
            .stream()
            .collect(Collectors.toMap(Product::getId, p -> p));

        StoreOrder newOrder = StoreOrder.builder()
            .orderNumber(orderNumber)
            .deliveryAddress(orderVM.getDeliveryAddress())
            .orderStatus(OrderStatusEnum.ORDER_PLACED)
            .isSuccess(false)
            .store(store)
            .customer(currentUser)
            .build();

        Set<OrderDetail> details = new HashSet<>();
        long totalPrice = 0L;
        for (OrderVM.ProductCartVM productCartVM : orderVM.getCarts()) {
            Product product = products.get(productCartVM.getProductId());
            OrderDetail detail = OrderDetail.builder()
                .product(product)
                .quantity(productCartVM.getQuantity())
                .totalPrice(product.getProductPrice() * productCartVM.getQuantity())
                .order(newOrder)
                .build();
            details.add(detail);
            totalPrice += product.getProductPrice() * productCartVM.getQuantity();
        }

        newOrder.setDetails(details);
        newOrder.setTotalPrice(totalPrice);

        return storeOrderRepository.save(newOrder);
    }

    public StoreOrder getOrderStatus(UUID orderId) {
        return storeOrderRepository.findById(orderId).orElseThrow(() -> new AppException("Order not found"));
    }

    public List<StoreOrder> getCustomerOrder() {
        User currentUser = SecurityUtils.getCurrentUserLogin()
            .flatMap(userRepository::findOneWithAuthoritiesByLogin)
            .orElseThrow(() -> new AppException("Request not valid"));

        return storeOrderRepository.findByCustomerId(currentUser.getId());
    }

    public List<StoreOrder> getStoreOrder() {
        User currentUser = SecurityUtils.getCurrentUserLogin()
            .flatMap(userRepository::findOneWithAuthoritiesByLogin)
            .orElseThrow(() -> new AppException("Request not valid"));

        return storeOrderRepository.findByStoreId(currentUser.getStore().getId());
    }

    public StoreOrder changeOrderStatus(UUID orderId, OrderStatusEnum changeStatus) {
        StoreOrder order = storeOrderRepository.findById(orderId).orElseThrow(() -> new AppException("Order not found"));

        order.setOrderStatus(changeStatus);
        if (changeStatus == OrderStatusEnum.ORDER_SUCCESS) {
            order.setIsSuccess(true);
        }

        return storeOrderRepository.save(order);
    }

    private String generateOrderNumber(UUID storeId) {
        Instant nowUtc = Instant.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss").withZone(ZoneOffset.UTC);
        String timestamp = formatter.format(nowUtc);

        String randomPart = generateRandomAlphanumeric(3); // You can adjust the length

        return String.format("%s-%s", timestamp, randomPart);
    }

    private static String generateRandomAlphanumeric(int length) {
        String characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        Random random = new Random();
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            sb.append(characters.charAt(random.nextInt(characters.length())));
        }
        return sb.toString();
    }
}
