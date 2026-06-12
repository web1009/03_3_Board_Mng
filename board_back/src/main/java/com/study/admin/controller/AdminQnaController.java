package com.study.admin.controller;

import com.study.common.dto.PageResponse;
import com.study.common.response.ApiResponse;
import com.study.qna.dto.QnaAnswerRequest;
import com.study.qna.dto.QnaResponse;
import com.study.qna.dto.QnaSearchRequest;
import com.study.qna.service.QnaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@RequestMapping("/api/admin/qna")
@RequiredArgsConstructor
public class AdminQnaController {

    private final QnaService qnaService;

    /**
     *
     * @param req
     * @return
     */
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<QnaResponse>>> getList(QnaSearchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(qnaService.getList(req)));
    }

    /**
     *
     * @param id
     * @return
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<QnaResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(qnaService.getDetailByAdmin(id)));
    }

    /**
     *
     * @param id
     * @param req
     * @return
     */
    @PostMapping("/{id}/answer")
    public ResponseEntity<ApiResponse<Void>> answer(@PathVariable Long id,
                                                     @Valid @RequestBody QnaAnswerRequest req) {
        qnaService.answer(id, req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    /**
     *
     * @param id
     * @return
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        qnaService.forceDelete(id);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
