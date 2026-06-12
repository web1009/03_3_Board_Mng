package com.study.comment.controller;

import com.study.comment.dto.CommentCreateRequest;
import com.study.comment.dto.CommentResponse;
import com.study.comment.service.CommentService;
import com.study.common.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;

    @GetMapping("/api/free/{boardId}/comments")
    public ResponseEntity<ApiResponse<List<CommentResponse>>> getFreeComments(@PathVariable Long boardId) {
        return ResponseEntity.ok(ApiResponse.ok(commentService.getList("FREE", boardId)));
    }

    @PostMapping("/api/free/{boardId}/comments")
    public ResponseEntity<ApiResponse<Void>> createFreeComment(
            @PathVariable Long boardId,
            @Valid @RequestBody CommentCreateRequest req) {
        commentService.create("FREE", boardId, req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @GetMapping("/api/gallery/{boardId}/comments")
    public ResponseEntity<ApiResponse<List<CommentResponse>>> getGalleryComments(@PathVariable Long boardId) {
        return ResponseEntity.ok(ApiResponse.ok(commentService.getList("GALLERY", boardId)));
    }

    @PostMapping("/api/gallery/{boardId}/comments")
    public ResponseEntity<ApiResponse<Void>> createGalleryComment(
            @PathVariable Long boardId,
            @Valid @RequestBody CommentCreateRequest req) {
        commentService.create("GALLERY", boardId, req);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @DeleteMapping("/api/comments/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            @RequestParam String password) {
        commentService.delete(id, password);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
