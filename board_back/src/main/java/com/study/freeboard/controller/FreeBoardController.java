package com.study.freeboard.controller;

import com.study.category.dto.CategoryResponse;
import com.study.category.service.CategoryService;
import com.study.common.dto.PageResponse;
import com.study.common.file.FileUploadService;
import com.study.common.file.FileValidator;
import com.study.common.file.UploadedFile;
import com.study.common.response.ApiResponse;
import com.study.freeboard.dto.*;
import com.study.freeboard.service.FreeBoardService;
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
@RequestMapping("/api/free")
@RequiredArgsConstructor
public class FreeBoardController {

    private final FreeBoardService freeBoardService;
    private final CategoryService categoryService;
    private final FileUploadService fileUploadService;

    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getCategories() {
        return ResponseEntity.ok(ApiResponse.ok(categoryService.getByBoardType("FREE")));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<FreeBoardResponse>>> getList(FreeBoardSearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(freeBoardService.getList(req)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<FreeBoardResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(freeBoardService.getDetail(id)));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> create(
            @Valid @ModelAttribute FreeBoardCreateRequest req,
            @RequestPart(required = false) List<MultipartFile> files) {
        freeBoardService.create(req, upload(files));
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> update(
            @PathVariable Long id,
            @Valid @ModelAttribute FreeBoardUpdateRequest req,
            @RequestPart(required = false) List<MultipartFile> files) {
        freeBoardService.update(id, req, upload(files));
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id,
                                                     @RequestParam String password) {
        freeBoardService.delete(id, password);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    private List<UploadedFile> upload(List<MultipartFile> files) {
        if (files == null || files.isEmpty()) return Collections.emptyList();
        FileValidator.validateFreeFiles(files);
        return files.stream()
                .filter(f -> !f.isEmpty())
                .map(f -> fileUploadService.save(f, "free"))
                .collect(Collectors.toList());
    }
}
