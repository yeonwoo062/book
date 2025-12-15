const nextButton = document.getElementById('nextButton');

// 2. 다음 페이지로 이동할 경로 정의
const nextPageUrl = 'index2.html'; 

// 3. NEXT 버튼에만 클릭 이벤트 리스너 추가
nextButton.addEventListener('click', (event) => {
    
    // 중요한 단계: 이벤트 버블링 방지
    // 만약 영상 자체에도 클릭 이벤트가 걸려 있다면, 
    // 이 버튼을 클릭했을 때 영상 이벤트까지 실행되는 것을 막기 위해 사용합니다.
    event.stopPropagation(); 
    

    // b. 페이지 이동
    window.location.href = nextPageUrl;
});