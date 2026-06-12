package com.study.gallery.dto;

import com.study.gallery.domain.Gallery;
import com.study.gallery.domain.GalleryImage;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.NullValueMappingStrategy;

@Mapper(componentModel = "spring", nullValueIterableMappingStrategy = NullValueMappingStrategy.RETURN_DEFAULT)
public interface GalleryConverter {
    @Mapping(source = "createdAtDisplay", target = "createdAt")
    GalleryResponse toResponse(Gallery gallery);

    GalleryImageResponse toImageResponse(GalleryImage image);
}
