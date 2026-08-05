function solution(progresses, speeds) {
    var answer = [];
    
    // 며칠 후 100이 넘는지 계산 - 올림계산
    const getRemainDay = (value, speed) => Math.ceil((100 - value) / speed);
    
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

    answer.push(complete) 
    
    return answer;
}