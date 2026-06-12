package com.study.comment.service;

import com.study.comment.domain.Comment;
import com.study.comment.dto.CommentConverter;
import com.study.comment.dto.CommentCreateRequest;
import com.study.comment.dto.CommentResponse;
import com.study.comment.mapper.CommentMapper;
import com.study.common.security.PasswordManager;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentMapper commentMapper;
    private final PasswordManager passwordManager;
    private final CommentConverter commentConverter;

    @Transactional(readOnly = true)
    public List<CommentResponse> getList(String boardType, Long boardId) {
        return commentMapper.findByBoard(boardType, boardId).stream()
                .map(commentConverter::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void create(String boardType, Long boardId, CommentCreateRequest req) {
        commentMapper.insert(Comment.builder()
                .boardType(boardType).boardId(boardId)
                .writer(req.getWriter())
                .password(passwordManager.encode(req.getPassword()))
                .content(req.getContent())
                .build());
    }

    @Transactional
    public void delete(Long id, String password) {
        passwordManager.verify(password, commentMapper.findPasswordById(id));
        commentMapper.delete(id);
    }
}
