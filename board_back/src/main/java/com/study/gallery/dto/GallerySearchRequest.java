package com.study.gallery.dto;

import com.study.common.dto.PageRequest;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GallerySearchRequest extends PageRequest {
    private Long categoryId;
}
