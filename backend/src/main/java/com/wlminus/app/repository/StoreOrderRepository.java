package com.wlminus.app.repository;

import com.wlminus.app.domain.StoreOrder;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Spring Data JPA repository for the StoreOrder entity.
 */
@SuppressWarnings("unused")
@Repository
public interface StoreOrderRepository extends JpaRepository<StoreOrder, UUID> {

    Optional<StoreOrder> findByOrderNumber(String orderNumber);

    List<StoreOrder> findByCustomerId(UUID customerId);

    List<StoreOrder> findByStoreId(UUID storeId);

    Optional<StoreOrder> findOneById(UUID orderId);
}
