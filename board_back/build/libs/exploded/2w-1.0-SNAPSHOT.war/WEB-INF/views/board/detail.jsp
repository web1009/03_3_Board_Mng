<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>게시글 상세 보기</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <style>
    .view-container { max-width: 900px; margin: 50px auto; border: 1px solid #dee2e6; padding: 30px; border-radius: 8px; }
    .info-header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
    .content-body { min-height: 300px; padding: 20px 0; line-height: 1.6; }
    .file-section { background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 30px; }
    .comment-section { border-top: 1px solid #ddd; padding-top: 20px; }
    .comment-item { border-bottom: 1px solid #eee; padding: 10px 0; }
  </style>
</head>
<body>

<div class="view-container">
  <div class="info-header">
    <h3 class="mb-3">${board.title}</h3>
    <div class="d-flex justify-content-between text-muted">
      <div>
        <span>작성자: <strong>${board.writer}</strong></span> |
        <span>등록일: <fmt:formatDate value="${board.createdAt}" pattern="yyyy-MM-dd HH:mm"/></span>
      </div>
      <div>조회수: <span class="badge bg-info text-dark">${board.viewCount}</span></div>
    </div>
  </div>

  <div class="content-body">
    ${board.content}
  </div>

  <div class="file-section">
    <h6><i class="bi bi-file-earmark-arrow-down"></i> 첨부파일</h6>
    <c:choose>
      <c:when test="${not empty fileList}">
        <ul class="list-unstyled mb-0">
          <c:forEach var="file" items="${fileList}">
            <li>
              <a href="/file/download.do?fileId=${file.id}" class="text-decoration-none">
                📎 ${file.originName}.${file.extension} (${file.size}KB)
              </a>
            </li>
          </c:forEach>
        </ul>
      </c:when>
      <c:otherwise><small class="text-muted">첨부된 파일이 없습니다.</small></c:otherwise>
    </c:choose>
  </div>

  <div class="comment-section">
    <h5>댓글 (${commentList.size()})</h5>
    <div class="comment-list mb-4">
      <c:forEach var="reply" items="${commentList}">
        <div class="comment-item">
          <div class="d-flex justify-content-between mb-1">
            <strong>${reply.writer}</strong>
            <small class="text-muted"><fmt:formatDate value="${reply.createdAt}" pattern="yyyy-MM-dd HH:mm"/></small>
          </div>
          <div>${reply.content}</div>
        </div>
      </c:forEach>
      <c:if test="${empty commentList}">
        <p class="text-center text-muted py-3">등록된 댓글이 없습니다.</p>
      </c:if>
    </div>

    <form action="/comment/write.do" method="post" class="card card-body">
      <input type="hidden" name="boardId" value="${board.id}">
      <div class="row g-2">
        <div class="col-md-2">
          <input type="text" name="writer" class="form-control" placeholder="작성자" required>
        </div>
        <div class="col-md-8">
          <textarea name="content" class="form-control" rows="2" placeholder="댓글을 입력하세요" required></textarea>
        </div>
        <div class="col-md-2 d-grid">
          <button type="submit" class="btn btn-dark">등록</button>
        </div>
      </div>
    </form>
  </div>

  <div class="text-center mt-5 pt-3 border-top">
    <button class="btn btn-secondary" onclick="location.href='/board/list.do?${searchDto.queryString}'">목록</button>
    <button class="btn btn-warning" onclick="location.href='/board/edit.do?id=${board.id}'">수정</button>
    <button class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal">삭제</button>
  </div>
</div>

<div class="modal fade" id="deleteModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <form action="/board/delete.do" method="post">
        <input type="hidden" name="id" value="${board.id}">
        <div class="modal-header">
          <h5 class="modal-title">게시글 삭제 확인</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <p>정말로 삭제하시겠습니까?<br><small class="text-danger">삭제를 위해 비밀번호를 입력해주세요.</small></p>

          <input type="password" name="password" class="form-control ${not empty errors.password ? 'is-invalid' : ''}" placeholder="비밀번호" required>

          <c:if test="${not empty errors.password}">
            <div class="invalid-feedback" style="display:block;">
                ${errors.password}
            </div>
          </c:if>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
