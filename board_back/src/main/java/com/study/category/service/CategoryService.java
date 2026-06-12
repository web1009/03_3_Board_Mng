package com.study.category.service;

import com.study.category.dto.CategoryConverter;
import com.study.category.dto.CategoryResponse;
import com.study.category.mapper.CategoryMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryMapper categoryMapper;
    private final CategoryConverter categoryConverter;

    @Transactional(readOnly = true)
    public List<CategoryResponse> getAll() {
        return categoryMapper.findAll().stream()
                .map(categoryConverter::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<CategoryResponse> getByBoardType(String boardType) {
        return categoryMapper.findByBoardType(boardType).stream()
                .map(categoryConverter::toResponse)
                .collect(Collectors.toList());
    }
}
