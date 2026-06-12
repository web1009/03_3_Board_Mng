package com.study.common.response;

import com.study.common.exception.ErrorCode;
import lombok.Getter;

import java.util.List;

@Getter
public class ApiResponse<T> {

    private final boolean success;
    private final String code;
    private final String message;
    private final T data;
    private final List<FieldErrorDetail> errors;

    private ApiResponse(boolean success, String code, String message,
                        T data, List<FieldErrorDetail> errors) {
        this.success = success;
        this.code    = code;
        this.message = message;
        this.data    = data;
        this.errors  = errors;
    }

    public static <T> ApiResponse<T> ok(T data) {
        return new ApiResponse<>(true, null, null, data, null);
    }

    public static ApiResponse<Void> ok() {
        return new ApiResponse<>(true, null, null, null, null);
    }

    public static ApiResponse<Void> fail(ErrorCode errorCode) {
        return new ApiResponse<>(false,
                errorCode.name(), errorCode.getMessage(), null, null);
    }

    public static ApiResponse<Void> validationFail(List<FieldErrorDetail> errors) {
        ErrorCode code = ErrorCode.INVALID_PARAMETER;
        return new ApiResponse<>(false,
                code.name(), code.getMessage(), null, errors);
    }
}
