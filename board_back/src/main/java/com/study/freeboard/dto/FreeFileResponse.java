package com.study.freeboard.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class FreeFileResponse {
    private final Long id;
    private final String originalName;
    private final String storedName;
    private final long fileSize;
}
