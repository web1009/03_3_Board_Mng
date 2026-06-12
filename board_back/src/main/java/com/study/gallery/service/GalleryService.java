package com.study.gallery.service;

import com.study.common.dto.PageResponse;
import com.study.common.exception.BoardNotFoundException;
import com.study.common.file.UploadedFile;
import com.study.common.security.PasswordManager;
import com.study.gallery.domain.Gallery;
import com.study.gallery.domain.GalleryImage;
import com.study.gallery.dto.*;
import com.study.gallery.mapper.GalleryImageMapper;
import com.study.gallery.mapper.GalleryMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GalleryService {

    private final GalleryMapper galleryMapper;
    private final GalleryImageMapper galleryImageMapper;
    private final PasswordManager passwordManager;
    private final GalleryConverter galleryConverter;

    @Transactional(readOnly = true)
    public PageResponse<GalleryResponse> getList(GallerySearchRequest req) {
        List<GalleryResponse> list = galleryMapper.findAll(req).stream()
                .map(gallery -> galleryConverter.toResponse(loadImages(gallery)))
                .collect(Collectors.toList());
        return PageResponse.of(list, galleryMapper.count(req));
    }

    @Transactional
    public GalleryResponse getDetail(Long id) {
        Gallery gallery = findOrThrow(id);
        galleryMapper.incrementViewCount(id);
        return galleryConverter.toResponse(loadImages(gallery));
    }

    @Transactional
    public void create(GalleryCreateRequest req, List<UploadedFile> uploadedImages) {
        Gallery gallery = Gallery.builder()
                .categoryId(req.getCategoryId())
                .writer(req.getWriter())
                .password(passwordManager.encode(req.getPassword()))
                .title(req.getTitle())
                .content(req.getContent())
                .build();
        galleryMapper.insert(gallery);
        persistImages(gallery.getId(), uploadedImages);
    }

    @Transactional
    public void update(Long id, GalleryUpdateRequest req, List<UploadedFile> uploadedImages) {
        findOrThrow(id);
        passwordManager.verify(req.getPassword(), galleryMapper.findPasswordById(id));
        galleryMapper.update(Gallery.builder()
                .id(id).categoryId(req.getCategoryId())
                .title(req.getTitle()).content(req.getContent()).build());
        if (!uploadedImages.isEmpty()) {
            galleryImageMapper.deleteByGalleryId(id);
            persistImages(id, uploadedImages);
        }
    }

    @Transactional
    public void delete(Long id, String password) {
        findOrThrow(id);
        passwordManager.verify(password, galleryMapper.findPasswordById(id));
        galleryMapper.delete(id);
    }

    @Transactional
    public void forceDelete(Long id) {
        findOrThrow(id);
        galleryMapper.delete(id);
    }

    private Gallery loadImages(Gallery gallery) {
        return gallery.withImages(galleryImageMapper.findByGalleryId(gallery.getId()));
    }

    private void persistImages(Long galleryId, List<UploadedFile> uploadedImages) {
        AtomicInteger order = new AtomicInteger(0);
        uploadedImages.forEach(uploadedImage -> galleryImageMapper.insert(GalleryImage.builder()
                .galleryId(galleryId)
                .originalName(uploadedImage.getOriginalName())
                .storedName(uploadedImage.getStoredName())
                .fileSize(uploadedImage.getFileSize())
                .sortOrder(order.getAndIncrement())
                .build()));
    }

    private Gallery findOrThrow(Long id) {
        return galleryMapper.findById(id)
                .orElseThrow(BoardNotFoundException::new);
    }
}
