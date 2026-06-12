package com.study.category.dto;

import com.study.category.domain.Category;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface CategoryConverter {
    CategoryResponse toResponse(Category category);
}
