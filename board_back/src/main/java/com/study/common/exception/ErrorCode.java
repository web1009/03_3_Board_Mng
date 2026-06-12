package com.study.common.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {

    BOARD_NOT_FOUND       (HttpStatus.NOT_FOUND,             "게시글을 찾을 수 없습니다."),
    PASSWORD_MISMATCH     (HttpStatus.UNAUTHORIZED,          "비밀번호가 올바르지 않습니다."),
    INVALID_PARAMETER     (HttpStatus.BAD_REQUEST,           "유효하지 않은 요청 값입니다."),
    FILE_UPLOAD_ERROR     (HttpStatus.BAD_REQUEST,           "파일 업로드에 실패했습니다."),
    FILE_COUNT_EXCEEDED   (HttpStatus.BAD_REQUEST,           "파일 개수가 허용 한도를 초과했습니다."),
    FILE_TYPE_NOT_ALLOWED (HttpStatus.BAD_REQUEST,           "허용되지 않는 파일 형식입니다."),
    FILE_SIZE_EXCEEDED    (HttpStatus.BAD_REQUEST,           "파일 크기가 허용 한도를 초과했습니다."),
    ANSWER_ALREADY_EXISTS (HttpStatus.CONFLICT,              "이미 답변이 등록된 문의입니다."),
    CANNOT_MODIFY_ANSWERED(HttpStatus.FORBIDDEN,             "답변 완료된 문의는 수정/삭제할 수 없습니다."),
    UNAUTHORIZED          (HttpStatus.UNAUTHORIZED,          "로그인이 필요합니다."),
    INVALID_CREDENTIALS   (HttpStatus.UNAUTHORIZED,          "아이디 또는 비밀번호가 올바르지 않습니다."),
    DUPLICATE_USERNAME    (HttpStatus.CONFLICT,              "이미 사용 중인 아이디입니다."),
    DUPLICATE_NICKNAME    (HttpStatus.CONFLICT,              "이미 사용 중인 닉네임입니다."),
    INTERNAL_SERVER_ERROR (HttpStatus.INTERNAL_SERVER_ERROR, "서버 오류가 발생했습니다.");

    private final HttpStatus status;
    private final String message;

    ErrorCode(HttpStatus status, String message) {
        this.status  = status;
        this.message = message;
    }
}
