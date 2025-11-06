// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const { Posting } = require("../models/posting.js");

// main()
//   .then(() => {
//     console.log("Connection Successful");
//   })
//   .catch((err) => console.log(err));

// async function main() {
//   await mongoose.connect("mongodb://127.0.0.1:27017/Post");
// }

// const initDB = async () => {
//   await Posting.deleteMany({});
//   initData.data.map((obj) => ({ ...obj, owner: "68e0810430c8202d21032d07" }));
//   await Posting.insertMany(initData.data);
//   console.log("Data was initialized");
// };
// initDB();

const mongoose = require("mongoose");
const initData = require("./data.js");
const Posting = require("../models/posting.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Post");
  console.log("Connection Successful");
}

const initDB = async () => {
  await Posting.deleteMany({});
  const updatedData = initData.data.map((obj) => ({
    ...obj,
    owner: "68e0810430c8202d21032d07",
  }));
  await Posting.insertMany(updatedData);
  console.log("Data was initialized");
};

main().then(initDB).catch(console.error);
