function solution(n, arr1, arr2) {
    const check_map = Array(n).fill('');
    const origin_arr1 = [...arr1].map(v => v.toString(2).padStart(n, 0));
    const origin_arr2 = [...arr2].map(v => v.toString(2).padStart(n, 0));
    
    for (let i = 0; i < n; i++) { // 행
        for (let j = 0; j < n; j++) { // 열
            if (origin_arr1[i][j] === '1' || origin_arr2[i][j] === '1') {
                check_map[i] += '1'
            } else{
                check_map[i] += '0' 
            }
        }
    }

    return check_map.map(row => [...row].map(col => col = col === '1' ? '#' : ' ').join(''));
}