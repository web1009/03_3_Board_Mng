package com.study.gallery.controller;

import com.study.category.dto.CategoryResponse;
import com.study.category.service.CategoryService;
import com.study.common.dto.PageResponse;
import com.study.common.file.FileUploadService;
import com.study.common.file.FileValidator;
import com.study.common.file.UploadedFile;
import com.study.common.response.ApiResponse;
import com.study.gallery.dto.*;
import com.study.gallery.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.validation.Valid;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/gallery")
@RequiredArgsConstructor
public class GalleryController {

    private final GalleryService galleryService;
    private final CategoryService categoryService;
    private final FileUploadService fileUploadService;

    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getCategories() {
        return ResponseEntity.ok(ApiResponse.ok(categoryService.getByBoardType("GALLERY")));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<GalleryResponse>>> getList(GallerySearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(galleryService.getList(req)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<GalleryResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(galleryService.getDetail(id)));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> create(
            @Valid @ModelAttribute GalleryCreateRequest req,
            @RequestPart(required = false) List<MultipartFile> images) {
        List<UploadedFile> uploaded = uploadImages(images);
        galleryService.create(req, uploaded);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> update(
            @PathVariable Long id,
            @Valid @ModelAttribute GalleryUpdateRequest req,
            @RequestPart(required = false) List<MultipartFile> images) {
        List<UploadedFile> uploaded = uploadImages(images);
        galleryService.update(id, req, uploaded);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id,
                                                     @RequestParam String password) {
        galleryService.delete(id, password);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    private List<UploadedFile> uploadImages(List<MultipartFile> images) {
        if (images == null || images.isEmpty()) return Collections.emptyList();
        FileValidator.validateGalleryImages(images);
        return images.stream()
                .filter(f -> !f.isEmpty())
                .map(f -> fileUploadService.save(f, "gallery"))
                .collect(Collectors.toList());
    }
}
