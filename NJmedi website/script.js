// 페이지 이동 함수들
function goToHome() {
    window.location.href = "index.html";
}

function goToAbout() {
    window.location.href = "about.html";
}

function goToProducts() {
    window.location.href = "products.html";
}

// 제품 필터링 함수 (products.html에서만 사용)
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // 필터 버튼 활성화 상태 변경
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // 제품 필터링
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// 로그인 함수
function showLogin() {
    alert('로그인 기능은 준비 중입니다.');
}

// 제품 카드 클릭 시 상세 정보
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('.product-name').textContent;
            alert(`${productName}의 상세 정보 페이지는 준비 중입니다.`);
        });
    });
});