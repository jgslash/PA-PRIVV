Date.prototype.addDays = function (days) {
  var date = new Date(this.valueOf());
  date.setDate(date.getDate() + days);
  return date;
};

export default function createCookie(res, name, data) {
  res.cookie(name, data, {
    secure: process.env.NODE_ENV !== "development",
    sameSite: 'Strict',
    expires: new Date().addDays(30)
  });
}