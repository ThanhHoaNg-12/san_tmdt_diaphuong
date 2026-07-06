package com.wlminus.app.service;

import com.wlminus.app.config.ApplicationProperties;
import com.wlminus.app.config.Constants;
import com.wlminus.app.domain.AppFile;
import com.wlminus.app.repository.AppFileRepository;
import com.wlminus.app.web.rest.errors.AppException;
import jakarta.transaction.Transactional;
import jakarta.validation.constraints.NotNull;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.*;

@Service
@Slf4j
public class AppFileService {

    private final AppFileRepository appFileRepository;

    IFileStorageService onUseStorageService;

    public AppFileService(
        ApplicationProperties applicationProperties,
        List<IFileStorageService> allFileStorageService,
        AppFileRepository appFileRepository
    ) {
        this.appFileRepository = appFileRepository;
        this.onUseStorageService =
            allFileStorageService
                .stream()
                .filter(f -> f.storageType() == applicationProperties.getUploadFile().getMode())
                .findFirst()
                .orElse(null);
        if (this.onUseStorageService == null) {
            throw new RuntimeException("AppFile service initialize error");
        }
    }

    public static String getNativeFileUrlFromStorageId(String storageId) {
        return String.format("%s/api/v1/files/serve/%s", Constants.HOST, storageId);
    }

    public List<AppFile> uploadMultipleFile(MultipartFile[] inputFile, Boolean isCompress) {
        log.info("Starting upload multiple file {}", inputFile.length);
        try {
            List<AppFile> proposedUpload = new ArrayList<>();
            for (MultipartFile multipartFile : inputFile) {
                proposedUpload.add(onUseStorageService.storeFile(multipartFile));
            }
            log.info("Successfully upload file");
            return appFileRepository.saveAll(proposedUpload);
        } catch (IOException e) {
            throw new AppException("Upload file error");
        }
    }

    public Resource serveFileByStorageId(@NotNull UUID storageId) {
        log.info("Serving file by id={}", storageId);
        AppFile existFile = appFileRepository.findByStorageId(storageId).orElseThrow(() -> new AppException("File not found"));
        try {
            return onUseStorageService.serveFile(existFile);
        } catch (IOException e) {
            throw new AppException("Read file error");
        }
    }

    public void deleteAppFileById(@NotNull UUID id) {
        log.info("Deleting file by id={}", id);
        AppFile appFile = appFileRepository
            .findById(id)
            .orElseThrow(() -> {
                log.debug("Not found file with id = {}", id);
                return new AppException("Not found file");
            });

        try {
            log.debug("The file id={} has already been deleted, now completely delete it", id);
            onUseStorageService.deleteFile(appFile);
            appFileRepository.deleteById(appFile.getId());
        } catch (IOException e) {
            throw new AppException("Read file error");
        }
    }

    public void deleteAppFile(List<AppFile> appFiles) {
        log.info("Deleting file by list={}", appFiles);
        for (AppFile appFile : appFiles) {
            try {
                log.debug("The file id={} has already been deleted, now completely delete it", appFile.getId());
                onUseStorageService.deleteFile(appFile);
                appFileRepository.deleteById(appFile.getId());
                return;
            } catch (IOException e) {
                throw new AppException("Read file error");
            }
        }
    }

    public Boolean isDeleteAppFile(AppFile currentImg, AppFile updateImg) {
        boolean isDelete = true;
        if (Objects.isNull(currentImg)) {
            isDelete = false;
        } else {
            if (Objects.nonNull(updateImg) && currentImg.getId().equals(updateImg.getId())) {
                isDelete = false;
            }
        }
        return isDelete;
    }

    @Transactional
    public void forceDelete(@NotNull UUID id) {
        log.info("Deleting file by id={}", id);
        AppFile appFile = appFileRepository
            .findById(id)
            .orElseThrow(() -> {
                log.debug("Not found file with id = {}", id);
                return new AppException("Not found file");
            });

        try {
            appFileRepository.deleteById(appFile.getId());
            appFileRepository.flush();
            onUseStorageService.deleteFile(appFile);
            log.info("Successfully force delete file: {}", appFile.getId());
        } catch (IOException e) {
            throw new AppException("Read file error");
        }
    }

    public static String getNativeFileUrlFromStorageId(UUID storageId) {
        return getNativeFileUrlFromStorageId(storageId.toString());
    }

    public AppFile uploadFile(MultipartFile inputFile) {
        log.info("Starting upload file {}", inputFile);
        try {
            AppFile proposedUpload = onUseStorageService.storeFile(inputFile);
            log.info("Successfully upload file");
            return appFileRepository.save(proposedUpload);
        } catch (IOException e) {
            log.error("Save file error with exception={}", e, e);
            throw new AppException("Upload file error");
        }
    }
}
