function solution(name, yearning, photo) {
    const score = new Map();
    name.forEach((v, i) => score.set(v, yearning[i])); 
    return photo.map(arr => arr.reduce((acc, cur) => acc + (score.get(cur) ?? 0), 0));
}