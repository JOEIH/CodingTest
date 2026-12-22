function solution(array, commands) {
    var answer = [];
    
    for (const command of commands) {
        const slicedArr = array.slice(command[0] - 1, command[1]).sort((a, b) => a - b);
        const k = slicedArr[command[2] - 1];
        answer.push(k);
    }
    
    return answer;
}