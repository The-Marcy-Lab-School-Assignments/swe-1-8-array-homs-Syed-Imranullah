// find
const getUserById = (users, id) => {
  return users.find((users) => users.id === id);
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((foods) => foods.name === "apple");
};

// reduce
const getSquaredTotal = (nums) => {
  return nums.reduce((total, nums) => total + nums * nums, 0);
};

// every
const hasOnlyEvenNumbers = (num) => {
  if (num.length === 0) {
    return false;
  }
  return num.every((num) => num % 2 === 0);
};

// some
const anyGreaterThan10 = (nums) => {
  return nums.some((num) => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (rounded) => {
  return rounded.map((round) => Math.round(round));
};

const onlyStrings = (str) => {
  return str.filter((str) => typeof str === "string");
};

const stringsToLength = (str) => {
  return str.map((str) => {
    return str.length;
  });
};

const totalGreaterThanGiven = (arr, num) => {
  const sum = arr.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0
  );
  const result = sum > num;
  return result;
};

const numberOfLongWords = (arr) => {
  const longWord = arr.filter((word) => word.length > 4);
  if (longWord.length === 0) {
    return 0;
  } else {
    return longWord.length;
  }
};

const numberOfCharacters = (obj) => {
  return obj.split("").reduce((acc, curr) => {
    if (acc[curr]) {
      acc[curr] += 1;
    } else {
      acc[curr] = 1;
    }
    return acc;
  }, {});
};

const removeJerkFromCompany = (people) => {
  const find = people.findIndex((people) => people.personality === "jerk");
  if (find !== -1) {
    people.splice(find, 1);
  }
};

const chosenCoordinates = (coordinate, num) => {
  return coordinate.find((coordinate) => coordinate[0] + coordinate[1] === num);
};

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort();
};

const sortNumbers = (nums) => {
  return nums.sort((a, b) => a - b);
};

const sortNumbersBetter = (nums, isDescending) => {
  if (isDescending === true) {
    return nums.sort((a, b) => b - a);
  } else {
    return nums.sort((a, b) => a - b);
  }
};

const sortUsersByOrder = (obj) => {
  return [...obj].sort((a, b) => a.order - b.order);
};

const sortUsersByName = (name) => {
  return [...name].sort((a, b) => {
    if (a.name < b.name) {
      return -1;
    }
    if (a.name > b.name) {
      return 1;
    }
  });
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
