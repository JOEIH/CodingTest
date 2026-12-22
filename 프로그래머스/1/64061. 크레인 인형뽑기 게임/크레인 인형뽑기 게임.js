function solution(board, moves) {
    let answer = 0; // 사라진 인형 개수
    const bucket = []; // 바구니
    
    for (const move of moves) {
        const last = bucket.at(-1);
        for (const row of board) {
            const target = row[move - 1];
            if (target !== 0) {
                if (last === target) {
                    bucket.pop();
                    row[move - 1] = 0; // 바구니에 넣긴 넣었으니 0 처리
                    answer += 2;
                    break;
                }
                bucket.push(target);
                row[move - 1] = 0;
                break;
            } 
        }
    }
    
    console.log(bucket)
    
    return answer;
}