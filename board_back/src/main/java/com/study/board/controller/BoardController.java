package com.study.board.controller;

import com.study.board.dto.*;
import com.study.board.service.BoardService;
import com.study.category.dto.CategoryResponse;
import com.study.category.service.CategoryService;
import com.study.common.dto.PageResponse;
import com.study.common.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/boards")
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;
    private final CategoryService categoryService;

    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getCategories() {
        return ResponseEntity.ok(ApiResponse.ok(categoryService.getAll()));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<BoardResponse>>> getList(BoardSearchRequest searchRequest) {
        return ResponseEntity.ok(ApiResponse.ok(boardService.getList(searchRequest)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BoardResponse>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(boardService.getDetail(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Void>> create(@Valid @RequestBody BoardCreateRequest request) {
        boardService.create(request);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> update(@PathVariable Long id,
                                                     @Valid @RequestBody BoardUpdateRequest request) {
        boardService.update(id, request);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id,
                                                     @RequestParam String password) {
        boardService.delete(id, password);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
