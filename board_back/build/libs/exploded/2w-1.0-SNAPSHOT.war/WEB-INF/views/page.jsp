<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<nav aria-label="Page navigation example">
    <ul class="pagination">

        <c:if test="${pageMaker.prev}">
            <li class="page-item">
                <a class="page-link" href="/board/list.do?pageNum=${pageMaker.startPage - 1}&${searchDto.queryString}">Previous</a>
            </li>
        </c:if>

        <c:forEach var="num" begin="${pageMaker.startPage}" end="${pageMaker.endPage}">
            <li class="page-item ${pageMaker.pageNum == num ? 'active' : ''}">
                <a class="page-link" href="/board/list.do?pageNum=${num}&${searchDto.queryString}">${num}</a>
            </li>
        </c:forEach>

        <c:if test="${pageMaker.next}">
            <li class="page-item">
                <a class="page-link" href="/board/list.do?pageNum=${pageMaker.endPage + 1}&${searchDto.queryString}">Next</a>
            </li>
        </c:if>

    </ul>
</nav>