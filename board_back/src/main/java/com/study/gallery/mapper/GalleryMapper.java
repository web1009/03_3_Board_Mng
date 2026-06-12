package com.study.gallery.mapper;

import com.study.gallery.domain.Gallery;
import com.study.gallery.dto.GallerySearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Optional;

@Mapper
public interface GalleryMapper {
    List<Gallery> findAll(GallerySearchRequest req);
    Optional<Gallery> findById(Long id);
    int count(GallerySearchRequest req);
    String findPasswordById(Long id);
    void insert(Gallery gallery);
    void update(Gallery gallery);
    void delete(Long id);
    void incrementViewCount(Long id);
}
