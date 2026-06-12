package com.study.gallery.mapper;

import com.study.gallery.domain.GalleryImage;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface GalleryImageMapper {
    List<GalleryImage> findByGalleryId(Long galleryId);
    void insert(GalleryImage image);
    void deleteByGalleryId(Long galleryId);
    void deleteById(Long id);
}
