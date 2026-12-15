function solution(sizes) {
    const max_w = Math.max(...sizes.map(v => v = Math.max(v[0], v[1])));
    const max_h = Math.max(...sizes.map(v => v = Math.min(v[0], v[1])));
    return max_w * max_h;
}