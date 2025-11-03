const filterVipUsers = (users, vipUserIdsSet) => {


  return users.filter(user => vipUserIdsSet.has(user.id))
};

const multiplicativeAverage = (nums) => {
  return nums.reduce((acc, num) => acc * num, 1) / nums.length
};



module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
// let product = 1;

  // for (let i = 0; i < nums.length; i++) {
  //   const num = nums[i];
  //   product *= num;
  // }

  // return product / nums.length;


    // const vipUserObjects = [];

  // for (let i = 0; i < users.length; i++) {
  //   const user = users[i];
  //   if (vipUserIdsSet.has(user.id)) {
  //     vipUserObjects.push(user);
  //   }
  // }

  // return vipUserObjects;