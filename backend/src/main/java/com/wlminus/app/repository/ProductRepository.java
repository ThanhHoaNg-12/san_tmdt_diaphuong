package com.wlminus.app.repository;

import com.wlminus.app.domain.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID> {

    @Query(value = "select p from Product p left join p.store where p.store.id = :storeId")
    Page<Product> getProductByStoreId(@Param("storeId") UUID storeId, Pageable pageable);

    List<Product> findProductByIdIn(List<UUID> ids);
}
