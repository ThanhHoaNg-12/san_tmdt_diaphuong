package com.wlminus.app.web.rest;

import com.wlminus.app.domain.AppFile;
import com.wlminus.app.service.AppFileService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/files")
@AllArgsConstructor
@Slf4j
public class AppFileResource {

    private final AppFileService appFileService;

    @GetMapping("/serve/{storageId}")
    public ResponseEntity<Resource> serveAppFileById(@PathVariable UUID storageId) {
        log.info("REST request to serve app file id={}", storageId);
        return ResponseEntity.ok(appFileService.serveFileByStorageId(storageId));
    }

    @PostMapping
    public ResponseEntity<AppFile> uploadOneFile(
        @RequestParam("file") MultipartFile inputFile,
        @RequestParam(name = "isCompress", required = false, defaultValue = "true") Boolean isCompress
    ) {
        log.info("REST request to upload file {}", inputFile);
        AppFile result = appFileService.uploadFile(inputFile);
        return ResponseEntity.status(HttpStatus.CREATED).body(result);
    }

    @PostMapping("/multiple")
    public ResponseEntity<List<AppFile>> uploadFiles(
        @RequestParam("files") MultipartFile[] inputFile,
        @RequestParam(name = "isCompress", required = false, defaultValue = "true") Boolean isCompress
    ) {
        log.info("REST request to upload multiple file {} and compress {}", inputFile.length, isCompress);
        List<AppFile> result = appFileService.uploadMultipleFile(inputFile, isCompress);
        return ResponseEntity.ok().body(result);
    }

    @DeleteMapping("/force-delete/{id}")
    public ResponseEntity<String> forceDeleteById(@PathVariable UUID id) {
        log.info("REST request to serve app file id={}", id);
        appFileService.forceDelete(id);
        return ResponseEntity.ok("");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAppFileById(@PathVariable UUID id) {
        log.info("REST request to delete app file id={}", id);
        appFileService.deleteAppFileById(id);
        return ResponseEntity.noContent().build();
    }
}
