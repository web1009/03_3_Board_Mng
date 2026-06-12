package com.study.category.mapper;

import com.study.category.domain.Category;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface CategoryMapper {
    List<Category> findAll();
    List<Category> findByBoardType(String boardType);
}
