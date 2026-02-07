"use server";

import { collections, connect } from "@/lib/MongoConnect";
import bcrypt from "bcryptjs";

export const postUser = async (payload) => {
  const { email, password, name } = payload;
  // check payload
  if (!email || !password) return null;
  // check user
  const isExist = await connect(collections.USERS).findOne({ email });
  if (isExist) return null;
  // create user
  const newUser = {
    providerId: "credentials",
    name,
    email,
    password: await bcrypt.hash(password, 10),
    role: "user",
  };
  // insert user
  const result = await connect(collections.USERS).insertOne(newUser);
  //   console.log(result);
  if (result.acknowledged) {
    return { ...result, insertedId: result.insertedId.toString() };
  }
  //   console.log(result);
};

export const loginUser = async (payload) => {
  console.log(payload);
  const { email, password } = payload;

  if (!email || !password) return null;
  const user = await connect(collections.USERS).findOne({ email });

  if (!user) return null;
  const isOk = await bcrypt.compare(password, user.password);

  if (isOk) {
    return user;
  } else {
    return null;
  }
};