package com.wlminus.app.service;

import com.wlminus.app.config.ApplicationProperties;
import com.wlminus.app.config.Constants;
import com.wlminus.app.domain.AppFile;
import com.wlminus.app.domain.FileLocationTypeEnum;
import com.wlminus.app.domain.FileTypeEnum;
import com.wlminus.app.web.rest.errors.AppException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.IIOImage;
import javax.imageio.ImageIO;
import javax.imageio.ImageWriteParam;
import javax.imageio.ImageWriter;
import javax.imageio.stream.ImageOutputStream;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.YearMonth;
import java.time.ZoneOffset;
import java.util.Iterator;
import java.util.Objects;
import java.util.UUID;

@Service
@Slf4j
public class NativeFileStorageService implements IFileStorageService {

    private final String uploadPathStr;

    public NativeFileStorageService(ApplicationProperties applicationProperties) throws IOException {
        final String rootPathStr = System.getProperty("user.dir");
        String uploadPath = rootPathStr + applicationProperties.getUploadFile().getNativeMode().getRelativePath();
        File directory = new File(uploadPath);
        if (!directory.exists()) {
            boolean rel = directory.mkdir();
            log.info("Create upload folder: {}", rel);
            if (!rel) {
                throw new IOException("Can't initialize upload folder");
            }
        }
        this.uploadPathStr = uploadPath;
    }

    @Override
    public FileLocationTypeEnum storageType() {
        return FileLocationTypeEnum.NATIVE;
    }

    @Override
    public AppFile storeFile(MultipartFile inputFile) throws IOException {
        log.info("Start store file in NATIVE mode file={}", inputFile);
        if (inputFile.isEmpty()) {
            throw new RuntimeException("File not valid");
        }
        String originalFileName = StringUtils.cleanPath(Objects.requireNonNull(inputFile.getOriginalFilename()));
        UUID storageId = UUID.randomUUID();
        String storageFileName = storageId.toString();

        YearMonth now = YearMonth.now(ZoneOffset.UTC);
        String fileTypeStr = originalFileName.substring(originalFileName.lastIndexOf(".") + 1).toUpperCase();

        FileTypeEnum fileType = Constants.ACCEPT_FILE_TYPE_TO_VALUE.get(fileTypeStr);
        if (fileType == null) {
            throw new AppException("File type not valid.");
        }
        Long fileSize = inputFile.getSize();

        Path fullPath = Path.of(this.uploadPathStr, String.valueOf(now.getYear()), String.valueOf(now.getMonth()));

        File finalUploadDestination = new File(fullPath.toUri());
        if (!finalUploadDestination.exists()) {
            boolean createFinalDestinationFolder = finalUploadDestination.mkdirs();
            System.out.println();
            if (!createFinalDestinationFolder) {
                throw new RuntimeException("Can't initialized upload folder");
            }
        }

        Path fileStoragePath = Path.of(fullPath.toString(), storageFileName);
        Files.copy(inputFile.getInputStream(), fileStoragePath, StandardCopyOption.REPLACE_EXISTING);

        return AppFile
            .builder()
            .name(originalFileName)
            .storageId(storageId)
            .type(fileType)
            .locationType(FileLocationTypeEnum.NATIVE)
            .storagePath(fileStoragePath.toString())
            .size(fileSize)
            .build();
    }

    @Override
    public Resource serveFile(AppFile logicalFile) {
        Path fullFilePath = Path.of(logicalFile.getStoragePath());
        return new FileSystemResource(fullFilePath);
    }

    @Override
    public Boolean deleteFile(AppFile logicalFile) {
        File needToDeleteFile = new File(logicalFile.getStoragePath());
        return needToDeleteFile.delete();
    }

    private void compress(Path fileStoragePath, Path fileProcessPath, String fileType) throws IOException {
        File inputFile = new File(fileProcessPath.toUri());
        BufferedImage inputImage = ImageIO.read(inputFile);

        Iterator<ImageWriter> writers = ImageIO.getImageWritersByFormatName(fileType);
        ImageWriter writer = writers.next();

        File outputFile = new File(fileStoragePath.toUri());
        ImageOutputStream outputStream = ImageIO.createImageOutputStream(outputFile);
        writer.setOutput(outputStream);

        ImageWriteParam params = writer.getDefaultWriteParam();
        params.setCompressionMode(ImageWriteParam.MODE_EXPLICIT);
        params.setCompressionQuality(0.5f);

        writer.write(null, new IIOImage(inputImage, null, null), params);

        outputStream.close();
        writer.dispose();
    }
}
