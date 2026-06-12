package com.study.qna.controller;

import com.study.common.dto.PageResponse;
import com.study.common.response.ApiResponse;
import com.study.qna.dto.*;
import com.study.qna.service.QnaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@RequestMapping("/api/qna")
@RequiredArgsConstructor
public class QnaController {

    private final QnaService qnaService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<QnaResponse>>> getList(QnaSearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(qnaService.getList(req)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<QnaResponse>> getDetail(
            @PathVariable Long id,
            @RequestParam(required = false) String password) {
        return ResponseEntity.ok(ApiResponse.ok(qnaService.getDetail(id, password)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Void>> create(@Valid @RequestBody QnaCreateRequest req) {
        qnaService.create(req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> update(@PathVariable Long id,
                                                     @Valid @RequestBody QnaUpdateRequest req) {
        qnaService.update(id, req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id,
                                                     @RequestParam String password) {
        qnaService.delete(id, password);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @PostMapping("/{id}/answer")
    public ResponseEntity<ApiResponse<Void>> answer(@PathVariable Long id,
                                                     @Valid @RequestBody QnaAnswerRequest req) {
        qnaService.answer(id, req);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
