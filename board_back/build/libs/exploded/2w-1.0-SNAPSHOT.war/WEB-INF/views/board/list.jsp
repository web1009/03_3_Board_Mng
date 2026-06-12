<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>자유 게시판 - 목록</title>
    <style>
        .td-title a {
            display: inline-block;
            max-width: 450px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            vertical-align: middle;
        }
    </style>
</head>
<body>

<div class="page-header">
    <span class="label">화면 명</span>
    <span class="title">게시판 목록</span>
    <span class="screen-id-label">화면 아이디</span>
</div>

<div class="content-wrapper">
    <h1 class="board-title">자유 게시판</h1>

    <form id="searchForm" action="/board/list.do" method="get">
        <div class="search-area">
            <span class="search-label">등록일</span>
            <div class="date-input">
                <span class="calendar-icon" onclick="openCalendar('startDate')">📅</span>
                <%-- 최근 1년 디폴트는 서비스에서 처리하지만, 화면 표시를 위해 param 사용 --%>
                <input type="text" id="startDate" name="startDate"
                       value="${pageMaker.startDate}" placeholder="YYYY.MM.DD" maxlength="10" />
            </div>
            <span class="date-separator">~</span>
            <div class="date-input">
                <span class="calendar-icon" onclick="openCalendar('endDate')">📅</span>
                <input type="text" id="endDate" name="endDate"
                       value="${pageMaker.endDate}" placeholder="YYYY.MM.DD" maxlength="10" />
            </div>

            <div class="divider-v"></div>

            <%-- 목록 1번: 카테고리 필터 --%>
            <select name="categoryId" class="category-select">
                <option value="">전체 카테고리</option>
                <c:forEach var="cat" items="${categoryList}">
                    <option value="${cat.id}" ${pageMaker.categoryId eq cat.id ? 'selected' : ''}>${cat.categoryName}</option>
                </c:forEach>
            </select>

            <%-- 목록 2번: 검색어 입력 --%>
            <input type="text" name="keyword" class="search-input"
                   value="${pageMaker.keyword}" placeholder="검색어를 입력해 주세요." />

            <button type="button" class="btn-search" onclick="doSearch()">검색</button>

            <%-- 목록 8번 유지를 위한 히든 필드 --%>
            <input type="hidden" name="pageNum" id="pageNum" value="${pageMaker.pageNum}" />
            <input type="hidden" name="amount" value="${pageMaker.amount}" />
        </div>
    </form>

    <%-- 목록 3번: 총 건수 --%>
    <p class="result-count">총 <strong>${totalCount}건</strong></p>

    <table class="board-table">
        <thead>
        <tr>
            <th class="col-category">카테고리</th>
            <th class="col-title">제목</th>
            <th class="col-author">작성자</th>
            <th class="col-views">조회수</th>
            <th class="col-regdate">등록 일시</th>
            <th class="col-moddate">수정 일시</th>
        </tr>
        </thead>
        <tbody>
        <c:choose>
            <c:when test="${not empty boardList}">
                <c:forEach var="item" items="${boardList}">
                    <tr>
                        <td>${item.categoryName}</td>
                        <td class="td-title">
                                <%-- 목록 4번: 첨부파일 아이콘 --%>
                            <c:if test="${item.attachCount > 0}">
                                <span class="attach-icon" title="첨부파일">📎</span>
                            </c:if>
                                <%-- 목록 8번: 상세 이동 시 검색 조건 포함 --%>
                            <a href="/board/view.do?id=${item.id}&${pageMaker.makeQueryString()}">
                                    ${item.titleDisplay} <%-- 기획안 5번: 제목 줄임 적용된 Getter --%>
                            </a>
                        </td>
                        <td>${item.writer}</td>
                        <td><fmt:formatNumber value="${item.viewCount}" pattern="#,###"/></td>
                        <td>${item.createdAtDisplay}</td> <%-- 목록 9번: KST 변환된 Getter --%>
                        <td>${item.updatedAtDisplay}</td> <%-- 목록 7번: '-' 처리된 Getter --%>
                    </tr>
                </c:forEach>
            </c:when>
            <c:otherwise>
                <tr>
                    <td colspan="6" style="padding: 50px 0;">조회된 결과가 없습니다.</td>
                </tr>
            </c:otherwise>
        </c:choose>
        </tbody>
    </table>

    <%-- 목록 8번: 페이지네이션 --%>
    <div class="pagination-wrap">
        <c:if test="${pageMaker.prev}">
            <button type="button" class="page-btn nav" onclick="goPage(1)">&lt;&lt;</button>
            <button type="button" class="page-btn nav" onclick="goPage(${pageMaker.startPage - 1})">&lt;</button>
        </c:if>

        <c:forEach var="num" begin="${pageMaker.startPage}" end="${pageMaker.endPage}">
            <button type="button" class="page-btn ${pageMaker.pageNum == num ? 'active' : ''}"
                    onclick="goPage(${num})">${num}</button>
        </c:forEach>

        <c:if test="${pageMaker.next}">
            <button type="button" class="page-btn nav" onclick="goPage(${pageMaker.endPage + 1})">&gt;</button>
            <button type="button" class="page-btn nav" onclick="goPage(${pageMaker.realEnd})">&gt;&gt;</button>
        </c:if>
    </div>

    <div class="btn-area">
        <button type="button" class="btn-register" onclick="location.href='/board/write.do?${pageMaker.makeQueryString()}'">등록</button>
    </div>
</div>

<script>
    function doSearch() {
        document.getElementById('pageNum').value = 1;
        document.getElementById('searchForm').submit();
    }

    function goPage(num) {
        document.getElementById('pageNum').value = num;
        document.getElementById('searchForm').submit();
    }
</script>
</body>
</html>