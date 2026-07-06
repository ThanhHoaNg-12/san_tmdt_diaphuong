package com.wlminus.app.repository;

import com.wlminus.app.domain.AppFile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface AppFileRepository extends JpaRepository<AppFile, UUID> {
    Optional<AppFile> findByStorageId(UUID storageId);
}
