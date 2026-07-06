package com.wlminus.app.web.rest.errors;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class AppException extends RuntimeException {

    private static final Integer DEFAULT_EXCEPTION_CODE = 5001;
    private final String message;
    private final Integer code;

    public AppException(String message) {
        super(message);
        this.message = message;
        this.code = DEFAULT_EXCEPTION_CODE;
    }
}
