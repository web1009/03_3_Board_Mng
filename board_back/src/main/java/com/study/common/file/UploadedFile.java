package com.study.common.file;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UploadedFile {
    private final String originalName;
    private final String storedName;
    private final long fileSize;
}
