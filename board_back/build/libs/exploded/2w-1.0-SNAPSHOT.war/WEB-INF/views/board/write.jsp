<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>게시글 작성</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <style>
    .container { max-width: 800px; margin-top: 50px; }
    .form-label { font-weight: bold; }
    .btn-area { margin-top: 30px; display: flex; gap: 10px; justify-content: center; }
  </style>
</head>
<body>

<div class="container">
  <h2 class="mb-4 text-center">게시글 작성</h2>

  <form action="/board/write.do" method="post" onsubmit="return validateForm()">

    <div class="mb-3">
      <label for="categoryId" class="form-label">카테고리</label>
      <select name="categoryId" id="categoryId" class="form-select">
        <option value="">카테고리를 선택해 주세요</option>
        <c:forEach var="cat" items="${categoryList}">
          <option value="${cat.id}">${cat.name}</option>
        </c:forEach>
      </select>
    </div>

    <div class="mb-3">
      <label for="writer" class="form-label">작성자</label>
      <input type="text" name="writer" id="writer" class="form-control" placeholder="이름을 입력하세요" maxlength="10">
    </div>

    <div class="mb-3">
      <label for="title" class="form-label">제목</label>
      <input type="text" name="title" id="title" class="form-control" placeholder="제목을 입력하세요 (최대 100자)" maxlength="100">
    </div>

    <div class="mb-3">
      <label for="content" class="form-label">내용</label>
      <textarea name="content" id="content" class="form-control" rows="12" placeholder="내용을 입력하세요"></textarea>
    </div>

    <div class="btn-area">
      <button type="button" class="btn btn-secondary" onclick="history.back()">취소</button>
      <button type="submit" class="btn btn-primary">저장</button>
    </div>
  </form>
</div>

<script>
  // 간단한 유효성 검사
  function validateForm() {
    const category = document.getElementById('categoryId').value;
    const writer = document.getElementById('writer').value.trim();
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();

    if (!category) {
      alert('카테고리를 선택해 주세요.');
      return false;
    }
    if (!writer) {
      alert('작성자를 입력해 주세요.');
      return false;
    }
    if (!title) {
      alert('제목을 입력해 주세요.');
      return false;
    }
    if (title.length < 4 || title.length > 100) {
      alert('제목은 4자 이상 100자 미만으로 입력해 주세요.');
      return false;
    }
    if (!content) {
      alert('내용을 입력해 주세요.');
      return false;
    }
    return true;
  }
</script>

</body>
</html>
