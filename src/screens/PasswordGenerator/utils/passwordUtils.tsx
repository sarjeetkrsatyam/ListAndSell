const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBER = "0123456789";
const SPECIAL = "!@#$%^&*()_+-=[]{}<>?";

export const generatePasswordUtil = ({
  length,
  lower,
  upper,
  number,
  special,
}: any) => {
  let pool = "";
  if (lower) pool += LOWER;
  if (upper) pool += UPPER;
  if (number) pool += NUMBER;
  if (special) pool += SPECIAL;

  if (!pool) return "";

  let pwd = "";
  for (let i = 0; i < length; i++) {
    pwd += pool[Math.floor(Math.random() * pool.length)];
  }
  return pwd;
};

export const calculateStrengthUtil = ({
  length,
  lower,
  upper,
  number,
  special,
}: any) => {
  let score = 0;
  if (lower) score++;
  if (upper) score++;
  if (number) score++;
  if (special) score++;
  if (length >= 12) score++;

  if (score <= 2) return "Weak";
  if (score === 3) return "Medium";
  return "Strong";
};
