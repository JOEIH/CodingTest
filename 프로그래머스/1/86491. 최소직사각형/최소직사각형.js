function solution(sizes) {
    const maxW = Math.max(...sizes.map(([w, h]) => Math.max(w, h)));
    const maxH = Math.max(...sizes.map(([w, h]) => Math.min(w, h)));
    return maxW * maxH;
}