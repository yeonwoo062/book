const imageElement = document.getElementById('imageElement');
const imageSlider = document.getElementById('imageSlider');
const nextButton = document.getElementById('nextButton');

// 2. 이미지 파일 경로 배열을 미리 정의합니다.
const BASE_PATH = './src/assets/';
const BASE_IMAGE = 'base_image.png';

// 배열 인덱스 0 ~ 9: 왼쪽 회전 (left_1.png ~ left_10.png)
const leftImages = Array.from({ length: 10 }, (_, i) => `left_${i + 1}.png`);

// 배열 인덱스 11 ~ 20: 오른쪽 회전 (right_1.png ~ right_10.png)
const rightImages = Array.from({ length: 10 }, (_, i) => `right_${i + 1}.png`);

// 모든 이미지를 하나의 배열로 합칩니다.
// [left_10... left_1], [base], [right_1... right_10] 순서가 되도록 재배열합니다.
// 이렇게 하면 슬라이더의 중앙(20)이 base_image에 매핑됩니다.
const imageSequence = [
    // 왼쪽 10개 (드래그 바의 최소값 10에 가까워질수록 회전이 심해짐)
    ...leftImages.reverse(), 
    // 기본 이미지 (드래그 바의 중앙값 20에 매핑)
    BASE_IMAGE,
    // 오른쪽 10개 (드래그 바의 최대값 30에 가까워질수록 회전이 심해짐)
    ...rightImages
];

// 3. 슬라이더(드래그 바)의 값이 변경될 때마다 실행될 함수
imageSlider.addEventListener('input', (event) => {
    // 슬라이더의 현재 값 (최소 10, 최대 30)
    const sliderValue = parseInt(event.target.value);
    
    // 이 값을 배열 인덱스 (0부터 20)로 매핑합니다. 
    // 예를 들어, sliderValue가 10이면 index 0 (left_10.jpg)
    // sliderValue가 20이면 index 10 (base_image.jpg)
    // sliderValue가 30이면 index 20 (right_10.jpg)
    const imageIndex = sliderValue - 10; 
    
    // 새로운 이미지 파일 이름을 가져옵니다.
    const newImageName = imageSequence[imageIndex];
    
    // 이미지 요소의 src 속성을 업데이트합니다.
    imageElement.src = BASE_PATH + newImageName;
});

// 4. NEXT 버튼 클릭 이벤트 (이전 요청과 동일)
const nextPageUrl = 'next-page.html'; 

nextButton.addEventListener('click', (event) => {
    event.stopPropagation();
    
    // 페이지 이동
    window.location.href = nextPageUrl;
});

const transitionOverlay = document.getElementById('transition-overlay');
const transitionVideo = document.getElementById('transitionVideo');

// 2. NEXT 버튼 클릭 이벤트 (로직 수정)
// nextPageUrl 변수는 이제 사용하지 않습니다.

nextButton.addEventListener('click', (event) => {
    event.stopPropagation();
    
    // a. 오버레이를 보이게 하고 영상을 준비합니다.
    transitionOverlay.classList.remove('hidden');
    transitionVideo.currentTime = 0; // 영상을 처음으로 되돌립니다.
    
    // b. 영상 재생을 시작합니다.
    transitionVideo.play().catch(error => {
        console.error("영상 재생 실패:", error);
        // 재생 실패 시 바로 오버레이 숨김
        transitionOverlay.classList.add('hidden');
    });

    // c. 영상 재생이 끝나는 이벤트 리스너를 설정합니다.
    transitionVideo.onended = () => {
        // ✨ 이 부분이 핵심: 영상이 끝나면 오버레이를 다시 숨깁니다. ✨
        transitionOverlay.classList.add('hidden');
        
        // 주의: 이 이벤트 리스너는 한 번만 실행되어야 하므로, 
        // 만약 다른 이벤트가 반복 실행되는 것을 원치 않는다면 아래와 같이 리스너를 제거하는 것이 좋습니다.
        transitionVideo.onended = null; 
    };
});