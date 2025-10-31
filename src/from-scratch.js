// find
const getUserById = (users, id) => {
  return users.find(users => users.id === id)
 };

// findIndex
const getIndexOfApple = (foods) => { 
  return foods.findIndex(foods => foods.name === 'apple')
};

// reduce
const getSquaredTotal = (nums) => { 
  return nums.reduce((total, nums) => total + nums * nums, 0)
};

// every
  const hasOnlyEvenNumbers = (num) => { 
    return num.map((evenNum) => evenNum % 2 === 0).every(Boolean) 
  };
 

// some
const anyGreaterThan10 = () => { };

// Use your judgement to decide which array method to use!
const roundAll = () => { };

const onlyStrings = () => { };

const stringsToLength = () => { };

const totalGreaterThanGiven = () => { };

const numberOfLongWords = () => { };

const numberOfCharacters = () => { };

const removeJerkFromCompany = () => { };

const chosenCoordinates = () => { };

// Sorting Functions
const sortWords = () => { };

const sortNumbers = () => { };

const sortNumbersBetter = () => { };

const sortUsersByOrder = () => { };

const sortUsersByName = () => { };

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
