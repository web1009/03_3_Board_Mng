package com.study.admin.controller;

import com.study.common.dto.PageResponse;
import com.study.common.response.ApiResponse;
import com.study.gallery.dto.GalleryResponse;
import com.study.gallery.dto.GallerySearchRequest;
import com.study.gallery.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/gallery")
@RequiredArgsConstructor
public class AdminGalleryController {

    private final GalleryService galleryService;

    /**
     *
     * @param req
     * @return
     */
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<GalleryResponse>>> getList(GallerySearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(galleryService.getList(req)));
    }

    /**
     *
     * @param id
     * @return
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<GalleryResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(galleryService.getDetail(id)));
    }

    /**
     *
     * @param id
     * @return
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        galleryService.forceDelete(id);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
