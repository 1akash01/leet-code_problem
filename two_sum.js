var twoSum = function(nums, target) {
  const previousValue = {};

  for (let i = 0; i < nums.length; i++) {
    const currentValue = nums[i];
    const neededValue = target - currentValue;

    if (previousValue[neededValue] !== undefined) {
      return [previousValue[neededValue],i];
    }

    previousValue[currentValue] = i;
  }
};

let numValue = [5,8,2,6,4,7];
let valTarget = 9;

let result = twoSum(numValue,valTarget);
console.log(result);
