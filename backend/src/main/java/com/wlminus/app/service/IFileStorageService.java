package com.wlminus.app.service;

import com.wlminus.app.domain.AppFile;
import com.wlminus.app.domain.FileLocationTypeEnum;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface IFileStorageService {
    FileLocationTypeEnum storageType();

    AppFile storeFile(MultipartFile inputFile) throws IOException;

    Resource serveFile(AppFile logicalFile) throws IOException;

    Boolean deleteFile(AppFile logicalFile) throws IOException;
}
