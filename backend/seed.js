// seed.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect("mongodb+srv://chandrakanth:ck@cluster0.48zsfkb.mongodb.net/slambook");

const rollNos = [
"22n201","22n202","22n203","22n204","22n205","22n206","22n207","22n208","22n209",
"22n210","22n211","22n212","22n213","22n214","22n215","22n216","22n217","22n218","22n219",
"22n220","22n221","22n222","22n223","22n224","22n225","22n226","22n227","22n228","22n229",
"22n230","22n231","22n232","22n233","22n234","22n235","22n236","22n237","22n238","22n239",
"22n240","22n241","22n242","22n243","22n244","22n245","22n246","22n247","22n248","22n249",
"22n250","22n251","22n252","22n253","22n254","22n255","22n256","22n257","22n258","22n259",
"22n260","22n261","22n262","22n263","22n264","22n265","22n266","22n267","22n268","22n269", 
"23n431","23n432","23n433","23n434","23n435","23n436"
]

async function seed() {
  for (let r of rollNos) {
    const hashed = await bcrypt.hash(r, 10);
    await User.create({ rollNo: r, password: hashed });
  }
  console.log("Done");
  process.exit();
}

seed();