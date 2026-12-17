function solution(s) {
    const dict = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    
    dict.forEach((str, i) => s = s.replaceAll(str, i));
    
    return Number(s);
}