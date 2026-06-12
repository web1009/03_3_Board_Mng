package com.study.freeboard.mapper;

import com.study.freeboard.domain.FreeFile;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Optional;

@Mapper
public interface FreeFileMapper {
    List<FreeFile> findByFreeId(Long freeId);
    Optional<FreeFile> findById(Long id);
    void insert(FreeFile file);
    void deleteByFreeId(Long freeId);
    void deleteById(Long id);
}
