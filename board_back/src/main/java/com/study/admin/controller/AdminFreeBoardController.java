package com.study.admin.controller;

import com.study.common.dto.PageResponse;
import com.study.common.response.ApiResponse;
import com.study.freeboard.dto.FreeBoardResponse;
import com.study.freeboard.dto.FreeBoardSearchRequest;
import com.study.freeboard.service.FreeBoardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/free")
@RequiredArgsConstructor
public class AdminFreeBoardController {

    private final FreeBoardService freeBoardService;

    /**
     *
     * @param req
     * @return
     */
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<FreeBoardResponse>>> getList(FreeBoardSearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(freeBoardService.getList(req)));
    }

    /**
     *
     * @param id
     * @return
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<FreeBoardResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(freeBoardService.getDetail(id)));
    }

    /**
     *
     * @param id
     * @return
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        freeBoardService.forceDelete(id);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
