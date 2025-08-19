const unameConf = {
  minLength: 3,
  maxLength: 16,
};

const emailConf = {
  maxLength: 64,
  whitelist: ["gmail.com", "yahoo.com", "outlook.com"],
};

const pwordConf = {
  minLength: 8,
  maxLength: 20,
};

export { unameConf, emailConf, pwordConf };