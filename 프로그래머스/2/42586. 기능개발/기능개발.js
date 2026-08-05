// progresses: 작업의 진도가 적힌 정수 배열
// speeds: 각 작업의 개발 속도
// index 순서대로 배포되어야 함
// 배포 하루에 한 번 - 하루 끝에
// 각 배포마다 몇 개의 기능이 배포되는지를 return

function solution(progresses, speeds) {
    var answer = [];
    
    // 며칠 후 100이 넘는지 계산
    const getRemainDay = (value, speeds) => {
        let sum = value;
        let count = 0
        while (sum < 100) {
            sum += speeds
            count++;
        }
        return count;
    }
    
    let currDay = getRemainDay(progresses[0], speeds[0])
    let complete = 1;
    
    for (let i = 1; i < progresses.length; i++) {
        const day = getRemainDay(progresses[i], speeds[i])
        if (day <= currDay) {
            complete++;
        } else {
            answer.push(complete);
            currDay = day;
            complete = 1; // 현재 작업이 다음 분기에 포함되어야 함
        }
    }
    
    // 항상 마지막 complete값이 존재
    // 1. 남은 작업이 현재 작업보다 빨리 끝나는 것만 남아있는 경우 complete = ??
    // 2. 남은 작업이 현재 작업보다 늦게 끝나는 경우 compelete = 1
    answer.push(complete) // 마지막 남은 작업은 항상 추가
    
    return answer;
}