import { ObjectId } from "mongodb";
const { collections, connect } = require("@/lib/MongoConnect");

export const getProducts = async () => {
  const products = await connect(collections.PRODUCTS).find().toArray();
  return products;
};

export const getSingleProduct = async (id) => {
  if (id.length != 24) {
    return {};
  }
  const query = {
    _id: new ObjectId(id),
  };

  const product = await connect(collections.PRODUCTS).findOne(query);
  return { ...product, _id: product._id.toString() } || {};
};
