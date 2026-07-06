package com.wlminus.app.config;

import com.wlminus.app.domain.FileTypeEnum;

import java.util.Map;

/**
 * Application constants.
 */
public final class Constants {

    // Regex for acceptable logins
    public static final String LOGIN_REGEX = "^(?>[a-zA-Z0-9!$&*+=?^_`{|}~.-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*)|(?>[_.@A-Za-z0-9-]+)$";

    public static final String SYSTEM = "system";
    public static final String DEFAULT_LANGUAGE = "en";

    public static final String HOST = "http://localhost:8080";
    public static final Map<String, FileTypeEnum> ACCEPT_FILE_TYPE_TO_VALUE = Map.of(
        "PNG",
        FileTypeEnum.IMAGE,
        "JPG",
        FileTypeEnum.IMAGE,
        "JPEG",
        FileTypeEnum.IMAGE,
        "PDF",
        FileTypeEnum.PDF,
        "DOC",
        FileTypeEnum.DOC,
        "VIDEO",
        FileTypeEnum.VIDEO
    );

    private Constants() {}
}
