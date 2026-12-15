function solution(nums) {
    const count = nums.length / 2;
    const set_nums = [...new Set(nums)];
    return set_nums.length > count ? count : set_nums.length;
}