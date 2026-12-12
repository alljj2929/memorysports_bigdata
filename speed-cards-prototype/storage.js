
// 훈련 기록 저장 (브라우저 localStorage)
// 이 파일은 "저장하고 읽는 일"만 한다. 기록을 만드는 일은 main.js가 한다.

// 저장 공간의 이름표(키). 뒤의 v1은 기록 구조 버전이다.
const TRIAL_STORAGE_KEY = "speedcards.trials.v1";


// 저장된 시행 기록 전체를 배열로 읽기
function loadTrials() {

    let raw = null;

    try {
        raw = localStorage.getItem(TRIAL_STORAGE_KEY);
    } catch (error) {
        console.warn("기록 읽기 실패:", error);
        return [];
    }

    // 아직 저장된 기록이 없음
    if (raw === null) {
        return [];
    }

    try {
        const parsed = JSON.parse(raw);

        if (Array.isArray(parsed)) {
            return parsed;
        }

        throw new Error("저장된 값이 배열이 아님");

    } catch (error) {

        // 깨진 값이 있으면 다음 저장 때 덮어써지므로
        // 다른 이름표로 옮겨 두고 빈 상태로 시작한다.
        console.warn("저장된 기록이 깨져 있어 따로 보관합니다:", error);

        try {
            localStorage.setItem(
                TRIAL_STORAGE_KEY + ".corrupt-" + Date.now(),
                raw
            );
            localStorage.removeItem(TRIAL_STORAGE_KEY);
        } catch (moveError) {
            console.warn("깨진 기록 보관 실패:", moveError);
        }

        return [];
    }
}


// 시행 기록 1개를 맨 뒤에 추가해 저장. 성공 true, 실패 false
function saveTrial(trial) {

    try {
        const trials = loadTrials();

        trials.push(trial);

        localStorage.setItem(
            TRIAL_STORAGE_KEY,
            JSON.stringify(trials)
        );

        return true;

    } catch (error) {
        // 용량 초과 등
        console.warn("기록 저장 실패:", error);
        return false;
    }
}


// 누적 시행 횟수
function getTrialCount() {
    return loadTrials().length;
}
