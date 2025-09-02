import { v4 as uuidv4 } from "uuid";

export const pay = async (cart, userId) => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("success");
    }, 1000);
  });

  return promise;
};

export const createOrder = async (cart, userId) => {
  const id = uuidv4();

  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(id);
    }, 1000);
  });

  return promise;
};

export const sendEmail = async (orderId, userId, emailResult) => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("success");
      // reject(new Error("Email failed"))
    }, 1000);
  });

  return promise;
};





