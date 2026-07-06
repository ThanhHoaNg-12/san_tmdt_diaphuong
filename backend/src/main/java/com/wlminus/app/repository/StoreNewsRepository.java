package com.wlminus.app.repository;

import com.wlminus.app.domain.StoreNews;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

import java.util.UUID;

/**
 * Spring Data JPA repository for the StoreNews entity.
 */
@SuppressWarnings("unused")
@Repository
public interface StoreNewsRepository extends JpaRepository<StoreNews, UUID> {}
