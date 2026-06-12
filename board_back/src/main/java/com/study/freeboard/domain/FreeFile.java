package com.study.freeboard.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FreeFile {
    private Long id;
    private Long freeId;
    private String originalName;
    private String storedName;
    private long fileSize;
}
