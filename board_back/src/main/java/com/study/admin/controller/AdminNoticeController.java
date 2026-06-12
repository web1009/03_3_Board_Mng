package com.study.admin.controller;

import com.study.category.dto.CategoryResponse;
import com.study.category.service.CategoryService;
import com.study.common.dto.PageResponse;
import com.study.common.response.ApiResponse;
import com.study.notice.dto.NoticeCreateRequest;
import com.study.notice.dto.NoticeResponse;
import com.study.notice.dto.NoticeSearchRequest;
import com.study.notice.dto.NoticeUpdateRequest;
import com.study.notice.service.NoticeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/admin/notices")
@RequiredArgsConstructor
public class AdminNoticeController {

    private final NoticeService noticeService;
    private final CategoryService categoryService;

    /**
     *
     * @return
     */
    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getCategories() {
        return ResponseEntity.ok(ApiResponse.ok(categoryService.getByBoardType("NOTICE")));
    }

    /**
     *
     * @param req
     * @return
     */
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<NoticeResponse>>> getList(NoticeSearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(noticeService.getList(req)));
    }

    /**
     *
     * @param id
     * @return
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<NoticeResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(noticeService.getDetail(id)));
    }

    /**
     *
     * @param req
     * @return
     */
    @PostMapping
    public ResponseEntity<ApiResponse<Void>> create(@Valid @RequestBody NoticeCreateRequest req) {
        noticeService.create(req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    /**
     *
     * @param id
     * @param req
     * @return
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> update(@PathVariable Long id,
                                                     @Valid @RequestBody NoticeUpdateRequest req) {
        noticeService.update(id, req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    /**
     *
     * @param id
     * @return
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        noticeService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
